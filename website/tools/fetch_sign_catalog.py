#!/usr/bin/env python3
"""Download the rest of Transportstyrelsen's sign catalogue and embed it.

  python tools/fetch_sign_catalog.py   -> writes src/signs-catalog.js

fetch_signs.py holds the hand-picked signs the lessons and pictures use, with readable keys.
This script adds every other sign, supplementary plate, signal and road marking that
Transportstyrelsen lists (https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/),
keyed by its official code in lower case ('a2', 'c36', 't6', 'sig8', 'm14').
The Swedish name is the official one from the page; the English name is ours (EN below).
A code already covered by fetch_signs.py is skipped.
"""
import base64, html, io, pathlib, re, urllib.request
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.transportstyrelsen.se'
INDEX = SITE + '/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/'
MAX = 200  # px on the long side; the app draws these at 84-120 px

# index page -> group key used by the app
PAGES = {
    'varningsmarken': 'warning', 'vajningspliktsmarken': 'priority', 'forbudsmarken': 'prohibition',
    'pabudsmarken': 'mandatory', 'anvisningsmarken': 'information', 'lokaliseringsmarken-for-vagvisning': 'direction',
    'lokaliseringsmarken-for-upplysning-om-serviceanlaggningar-med-mera': 'service',
    'lokaliseringsmarken-for-turistiskt-intressanta-mal-med-mera': 'service', 'upplysningsmarken': 'information',
    'tillaggstavlor': 'plates', 'trafiksignaler': 'signals', 'vagmarkeringar': 'markings',
    'andra-anordningar-for-anvisningar-for-trafiken': 'devices',
}
# codes fetch_signs.py already embeds under readable keys
HAVE = set('A1 A3 A5 A9 A10 A13 A15 A16 A19 A20 A22 A25 A28 A30 A34 A35 A36 A40 B1 B2 B3 B4 B5 B6 B7 B8 '
           'C1 C2 C25 C26 C27 C31 C35 C39 D1 D2 D3 D4 D5 D6 D10 E1 E2 E3 E9 E16 E17 E18 E19 E24'.split())
SKIP = {'SIG6', 'SIG7'}  # sound signals for blind pedestrians: nothing to see

EN = {
    'A2': 'Warning: several dangerous bends', 'A4': 'Warning: steep hill upwards', 'A6': 'Warning: bridge', 'A7': 'Warning: quay or ferry berth',
    'A8': 'Warning: uneven road', 'A11': 'Warning: loose chippings', 'A12': 'Warning: falling rocks', 'A14': 'Warning: pedestrians',
    'A17': 'Warning: skiers', 'A18': 'Warning: horse riders', 'A21': 'End of roadworks', 'A23': 'Warning: low-flying aircraft',
    'A24': 'Warning: side wind', 'A26': 'Warning: tunnel', 'A27': 'Warning: soft verge or high road edge',
    'A29': 'Warning: junction where traffic from the side road must give way or stop', 'A31': 'Warning: slow-moving vehicles',
    'A32': 'Warning: horse-drawn vehicles', 'A33': 'Warning: snowmobiles crossing', 'A37': 'Warning: tram crossing without barriers',
    'A38': 'Distance to level crossing', 'A39': 'Cross sign at a level crossing', 'A41': 'Warning: accident',
    'C3': 'No motor vehicles except class II mopeds', 'C4': 'No motor vehicles with more than two wheels',
    'C5': 'No motorcycles or class I mopeds', 'C6': 'No motor vehicles towing a trailer', 'C7': 'No heavy lorries',
    'C8': 'No tractors or class II motor implements', 'C9': 'No vehicles carrying dangerous goods', 'C10': 'No cycles or class II mopeds',
    'C11': 'No class II mopeds', 'C12': 'No horse-drawn vehicles', 'C13': 'No off-road vehicles', 'C14': 'No horse riding',
    'C15': 'No pedestrians', 'C16': 'Maximum vehicle width', 'C17': 'Maximum vehicle height', 'C18': 'Maximum vehicle length',
    'C19': 'Minimum distance between vehicles', 'C20': 'Maximum gross weight of vehicle', 'C21': 'Maximum gross weight of vehicle or combination',
    'C22': 'Bearing capacity class', 'C23': 'Maximum axle load', 'C24': 'Maximum bogie load', 'C28': 'End of no overtaking',
    'C29': 'No overtaking by heavy lorries', 'C30': 'End of no overtaking by heavy lorries', 'C32': 'End of temporary speed limit',
    'C33': 'Stop at customs', 'C34': 'Stop for the stated purpose', 'C36': 'No parking on odd-numbered dates',
    'C37': 'No parking on even-numbered dates', 'C38': 'Date parking (datumparkering)', 'C40': 'Designated parking place (ändamålsplats)',
    'C41': 'End of designated parking place', 'C42': 'Turning place', 'C43': 'End of turning place',
    'C44': 'No motor vehicles with studded tyres except class II mopeds', 'C45': 'Special rules for stopping and parking',
    'C46': 'Maximum triple-axle load',
    'D7': 'Separate footpath and cycle path', 'D8': 'Bridle path', 'D9': 'Route for off-road vehicles',
    'D11': 'End of mandatory path, lane or route', 'D12': 'Mandatory direction for vehicles carrying dangerous goods',
    'E4': 'End of expressway', 'E5': 'Built-up area', 'E6': 'End of built-up area', 'E7': 'Pedestrian street (gågata)',
    'E8': 'End of pedestrian street', 'E10': 'End of pedestrian priority zone', 'E11': 'Recommended lower speed',
    'E12': 'End of recommended lower speed', 'E13': 'Recommended maximum speed', 'E14': 'End of recommended maximum speed',
    'E15': 'Zip merge (sammanvävning)', 'E20': 'Zone sign', 'E21': 'End of zone', 'E22': 'Bus stop', 'E23': 'Taxi rank',
    'E25': 'Toll road', 'E26': 'Tunnel', 'E27': 'Emergency lay-by', 'E28': 'Emergency exit', 'E29': 'Escape route',
    'E30': 'Special parking rules', 'E31': 'Environmental zone (miljözon)', 'E32': 'End of environmental zone', 'E33': 'Cycle street',
    'E34': 'End of cycle street',
    'F1': 'Advance direction sign', 'F2': 'Advance direction sign where a turn is banned', 'F3': 'Advance direction sign (table)',
    'F4': 'Advance exit sign', 'F5': 'Direction sign', 'F6': 'Direction sign (table)', 'F7': 'Exit direction sign',
    'F8': 'Lane direction sign', 'F9': 'Grouped direction sign', 'F10': 'Place name sign', 'F11': 'Street name',
    'F12': 'Name of watercourse', 'F13': 'Distance sign', 'F14': 'Road number', 'F15': 'Diversion', 'F16': 'Lane added',
    'F17': 'Lane ends (number of lanes reduced)', 'F18': 'Lane layout ahead', 'F19': 'Joining road with acceleration lane',
    'F20': 'Joining road with its own lane', 'F21': 'Lane layout before a junction', 'F22': 'National border sign',
    'F23': 'Advance direction sign for a diversion', 'F24': 'Direction to follow on a diversion', 'F25': 'Lane ends', 'F26': 'Lane closed',
    'F27': 'Junction number', 'F28': 'Multi-storey car park', 'F29': 'Park and ride', 'F30': 'Local loop',
    'F31': 'Suitable route for a vehicle type or road-user group', 'F31a': 'Route for long vehicle combinations',
    'F32': 'Route for dangerous goods', 'F33': 'Rescue point',
    'H1': 'Information point', 'H2': 'Vehicle repair workshop', 'H3': 'Fuel', 'H4': 'Gas for vehicles', 'H5': 'Café',
    'H6': 'Restaurant', 'H7': 'Hotel', 'H8': 'Hostel', 'H9': 'Holiday cabins', 'H10': 'Cabin', 'H11': 'Campsite',
    'H12': 'Caravan site', 'H13': 'Rest area', 'H14': 'Toilet', 'H15': 'Bathing place', 'H16': 'Outdoor recreation area',
    'H17': 'Hiking trail', 'H18': 'Chairlift', 'H19': 'Drag lift', 'H20': 'Golf course', 'H21': 'Fishing licences sold',
    'H22': 'Place of interest', 'H23': 'Roadside services ahead', 'H24': 'Bed and breakfast', 'H25': 'Farm shop',
    'H26': 'Handicrafts', 'H27': 'Charging station', 'H28': 'Site for motorhomes only',
    'I1': 'Tourist route', 'I2': 'Tourist area', 'I3': 'Landmark', 'I4': 'World Heritage Site',
    'J2': 'Information sign', 'J3': 'Danger: live power line',
    'T1': 'Length of road section', 'T2': 'Distance', 'T3': 'Distance to stop line', 'T4': 'Clear width', 'T5': 'Total weight',
    'T6': 'Time period', 'T7': 'People with reduced mobility', 'T8': 'Symbol plate', 'T9': 'People with impaired sight',
    'T10': 'People with impaired hearing', 'T11': 'Extent', 'T12': 'Direction', 'T13': 'All-way give way', 'T14': 'All-way stop',
    'T15': 'Layout of the priority road at the junction', 'T16': 'Charge', 'T17': 'Parking disc', 'T18': 'Permitted parking time',
    'T19': 'Residents', 'T20': 'Parking ticket', 'T21': 'How vehicles are to be parked', 'T22': 'Text plate', 'T23': 'Tunnel category',
    'T24': 'Charging place', 'T25': 'Open 24 hours',
    'SIG1': 'Signal: red', 'SIG2': 'Signal: red and yellow', 'SIG3': 'Signal: green', 'SIG4': 'Signal: yellow',
    'SIG5': 'Signal: flashing yellow', 'SIG8': 'Public transport signal: S', 'SIG9': 'Public transport signal: S with horizontal bar',
    'SIG10': 'Public transport signal: vertical bar or arrow', 'SIG11': 'Public transport signal: horizontal bar',
    'SIG12': 'Lane signal: red cross', 'SIG13': 'Lane signal: yellow arrow or arrows', 'SIG14': 'Lane signal: green arrow',
    'SIG16': 'Flashing red lights', 'SIG17': 'Steady red light', 'SIG18': 'Flashing yellow light: take extra care',
    'M1': 'Centre line or lane line', 'M2': 'Edge line', 'M3': 'Warning line', 'M4': 'Guide line', 'M5': 'Cycle lane line',
    'M6': 'Line for a public transport lane', 'M7': 'Reversible lane', 'M8': 'Solid line', 'M9': 'Hatched area (spärrområde)',
    'M10': 'Centre or lane line beside a solid line', 'M11': 'Warning line beside a solid line', 'M12': 'Centre line and warning line',
    'M13': 'Stop line', 'M14': 'Give-way line', 'M15': 'Pedestrian crossing marking', 'M16': 'Cycle passage or cycle crossing marking',
    'M17': 'Speed bump marking', 'M17a': 'Cycle box', 'M18': 'Give way or stop ahead (road marking)', 'M19': 'Lane arrows',
    'M20': 'Change lanes', 'M21': 'No stopping or parking (yellow marking)', 'M22': 'No parking (yellow marking)',
    'M23': 'No stopping and parking, or no parking (yellow marking)', 'M24': 'Parking space marking', 'M25': 'Pedestrian and cycle arrow',
    'M26': 'Cycle symbol', 'M27': 'Pedestrian symbol', 'M28': 'BUS marking', 'M29': 'Speed marking', 'M30': 'Road number marking',
    'M31': 'Designated place marking', 'M32': 'STOP marking', 'M33': 'Reduced-mobility symbol', 'M34': 'Information marking',
    'X1': 'Marker arrow', 'X2': 'Obstacle marker', 'X3': 'Marker for a side obstacle or speed bump', 'X4': 'Exit marker',
    'X5': 'Flashing yellow arrow or arrows', 'X6': 'Special warning device', 'X7': 'Road barrier', 'X8': 'Temporary closure',
    'X9': 'Roundabout direction marker', 'X10': 'Post marker',
}


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (korkort30 sign fetch)'})
    return urllib.request.urlopen(req, timeout=30).read()


def shrink(raw):
    im = Image.open(io.BytesIO(raw)).convert('RGBA')
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    im = im.quantize(colors=64, method=Image.Quantize.FASTOCTREE)
    out = io.BytesIO()
    im.save(out, 'PNG', optimize=True)
    return im.size, out.getvalue()


def items(page):
    s = get(INDEX + page + '/').decode('utf-8')
    for body in re.findall(r'<a class="roadsign-item[^"]*"\s+href="[^"]+"(.*?)</a>', s, re.S):
        img = re.search(r'<img src="([^"]+)"', body)
        txt = re.search(r'roadsign-text[^>]*>(.*?)</p>', body, re.S)
        t = html.unescape(re.sub(r'\s+', ' ', txt.group(1)).strip()) if txt else ''
        m = re.match(r'([A-Z]+\d+[a-z]?)(?:-\d+)?\.\s*(.*)', t)
        if m and img:
            yield m.group(1), m.group(2), SITE + img.group(1)


# Short official names ('Röd', 'Avstånd', 'Övergångsställe') say what kind of thing they are, so they read well
# as quiz answers and never clash with a sign of the same name.
PREFIX = {'plates': ('Plate: ', 'Tilläggstavla: '), 'signals': ('', 'Trafiksignal: '), 'markings': ('', 'Vägmarkering: ')}


def names(code, group, sv):
    en_p, sv_p = PREFIX.get(group, ('', ''))
    if sv_p and not (len(sv) > 1 and sv[1].isupper()):
        sv = sv[0].lower() + sv[1:]
    return en_p + EN[code], sv_p + sv


def js(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


if __name__ == '__main__':
    lines = ['/* Generated by tools/fetch_sign_catalog.py. Do not edit.',
             ' * The rest of Transportstyrelsen\'s sign catalogue (vägmärkesförordningen, SFS 2007:90), from transportstyrelsen.se.',
             ' * key: [official code, group, English name, official Swedish name, width, height, data URI] */',
             'window.SIGN_CATALOG = {']
    missing = []
    for page, group in PAGES.items():
        for code, sv, url in items(page):
            if code in HAVE or code in SKIP:
                continue
            if code not in EN:
                missing.append(code); continue
            (w, h), png = shrink(get(url))
            en, sv = names(code, group, sv)
            lines.append(f"  {js(code.lower())}: [{js(code)}, {js(group)}, {js(en)}, {js(sv)}, {w}, {h}, 'data:image/png;base64,{base64.b64encode(png).decode()}'],")
            print(f'{code:6} {group:12} {w}x{h} {len(png) // 1024} KB  {sv}')
    lines.append('};')
    out = ROOT / 'src' / 'signs-catalog.js'
    out.write_text('\n'.join(lines) + '\n', encoding='utf-8')
    print('wrote', out, f'({out.stat().st_size // 1024} KB)')
    if missing:
        print('NO ENGLISH NAME (skipped):', ' '.join(missing))
