LESSONS.signs = {
  title: 'Road signs and road markings',
  minutes: 50,
  updated: '2026-10-22T14:00:00Z',
  intro: 'Signs and markings tell you what you must do, what you must not do and what lies ahead. On the test you must recognise them quickly, so learn the shapes and colours first and the details second.',
  sections: [
    {
      h: 'Shapes and colours',
      body: '<p>You can tell what kind of sign it is before you read the symbol:</p><ul>' +
        '<li><strong>Warning signs</strong>: triangles with a yellow background and red border. They warn of a danger ahead, for example a crossroads. The <strong>moose sign</strong> (älg) warns that moose may cross the road: lower your speed, watch the verges and be ready to slow down. Dawn and dusk are high-risk times.</li>' +
        '<li><strong>Prohibition signs</strong>: round with a red border. They tell you what you must <em>not</em> do (including speed limits).</li>' +
        '<li><strong>Mandatory signs</strong>: round and blue. They tell you what you <em>must</em> do, for example straight ahead only. The <strong>pass on the right</strong> sign means you must pass on the right side of the sign and of the traffic island it stands on.</li>' +
        '<li><strong>Information signs</strong>: mostly blue rectangles, such as parking, motorway and pedestrian crossing.</li>' +
        '<li><strong>Priority signs</strong> have their own shapes: the upside-down triangle (give way), the octagon (stop) and the yellow diamond (priority road).</li></ul>',
      pics: [{ signs: ['w-crossroads', 'no-overtaking', 'mandatory-straight', 'parking'], labels: ['Warning', 'Prohibition', 'Mandatory', 'Information'] }, { signs: ['w-moose', 'pass-right'], labels: ['Warning', 'Mandatory'] }],
    },
    {
      h: 'Priority signs',
      body: '<p><strong>Give way</strong> (väjningsplikt): let traffic on the road you are entering pass; stop only if needed. <strong>Stop</strong> (stopplikt): always stop completely at the stop line, even if the road is clear, then give way. ' +
        'The <strong>yellow diamond</strong> marks a priority road (huvudled): side roads give way to you. When it is crossed out, the priority road ends and the normal rules apply again: check the signs at each junction, and where there are none the right-hand rule applies.</p>' +
        '<p>At narrow places, the red-ringed sign means <em>you</em> give way to oncoming traffic; the blue square means oncoming traffic gives way to you.</p>',
      pics: [{ signs: ['yield', 'stop', 'main-road', 'end-main-road'], labels: ['Give way', 'Stop', 'Priority road', 'End of priority road'] }, { signs: ['oncoming-priority', 'priority-over-oncoming'], labels: ['You give way', 'You have priority'] }],
    },
    {
      h: 'Common prohibition signs',
      body: '<ul><li><strong>No entry</strong> (white bar): you may not drive in from this direction.</li>' +
        '<li><strong>No vehicles</strong> (empty red ring): no vehicle traffic in either direction.</li>' +
        '<li><strong>No overtaking</strong>: you may not overtake motor vehicles other than two-wheeled mopeds and motorcycles. You may still overtake a cyclist if it is safe.</li>' +
        '<li><strong>No parking</strong> (one red bar): you may still stop to let passengers on or off, or to load goods.</li>' +
        '<li><strong>No stopping</strong> (red cross): no stopping and no parking at all, not even to drop off a passenger. You may only stop if the traffic situation forces you to.</li></ul>',
      pics: [{ signs: ['no-entry', 'no-vehicles', 'no-parking', 'no-stopping'], labels: ['No entry', 'No vehicles', 'No parking', 'No stopping'] }],
    },
    {
      h: 'Lines along the road',
      body: '<p>A normal <strong>centre line</strong> has short dashes and long gaps. A <strong>warning line</strong> has long dashes and short gaps: you may cross it, but something dangerous or a solid line is coming. A <strong>solid line</strong> (spärrlinje) must not be crossed or straddled. It is used where driving in the oncoming lane would be dangerous, for example because visibility is too short. ' +
        'If there is a double line, follow the line nearest to you. Traffic with the broken line on its side may cross it.</p>',
      pics: [{ road: { lanes: 2, centre: 'warning', you: { lane: 'right', y: 320 } } }, { road: { lanes: 2, centre: 'solid-left', you: { lane: 'right', y: 320 } } }],
    },
    {
      h: 'Lines across the road and crossings',
      body: '<p><strong>Shark teeth</strong> (a give way line) show where to stop if you must give way. A <strong>stop line</strong> is a solid bar, used with the stop sign or traffic lights. ' +
        'A <strong>zebra crossing</strong> has wide white stripes: give way to pedestrians who are on it or about to step onto it. A <strong>cycle crossing</strong> is marked with square blocks: slow down and let cyclists who are on it or about to ride onto it cross.</p>' +
        '<p>The blue square <strong>pedestrian crossing sign</strong> stands at the crossing itself. The warning triangle with a pedestrian is put up in advance, where the crossing may be hard to see.</p>',
      pics: [{ signs: ['w-pedestrian-crossing', 'ped-crossing'], labels: ['Warning', 'Pedestrian crossing'] }, { junction: { arms: ['E', 'S', 'W'], you: { arm: 'S', path: 'right' }, signs: { S: 'yield' }, lines: { S: 'yield' }, crossings: ['E'], bikeCrossings: ['W'] } }],
    },
    {
      h: 'Zones and speed',
      body: '<p>In a <strong>gångfartsområde</strong> (walking-pace zone) you drive at walking pace, give way to pedestrians and park only where marked. ' +
        'Where no speed limit is signed, the basic limit is <strong>50 km/h</strong> in built-up areas and <strong>70 km/h</strong> outside them. ' +
        'The <strong>M</strong> sign marks a passing place on a narrow road; never park there.</p>',
      pics: [{ signs: ['pedestrian-zone', 'meeting-place', 'ped-crossing', 'bike-crossing'], labels: ['Walking-pace zone', 'Passing place', 'Pedestrian crossing', 'Cycle crossing'] }],
    },
    {
      h: "Every warning sign",
      body: "<p>Warning signs are <strong>triangles pointing up</strong>, with a red border and a yellow face. They tell you about a danger ahead, such as a bend, a junction, animals, children or a level crossing. They do not change the rules by themselves: slow down and be ready for what the sign shows.</p>" +
        "<p>A plate under the sign can say how far away the danger is, or how long the stretch is. Learn every sign below: on the test you are shown one and asked what it means.</p>",
      signGroup: "Warning signs",
    },
    {
      h: "Every priority sign",
      body: "<p>Priority signs tell you <strong>who gives way</strong>: at the next junction (give way, stop, priority road) or on a narrow stretch where only one direction fits at a time.</p>",
      signGroup: "Priority signs",
    },
    {
      h: "Every prohibition sign",
      body: "<p>Prohibition signs are mostly <strong>round with a red border</strong>. They tell you what you <strong>must not do</strong>: drive in, turn, overtake, stop or park, drive faster than the limit, or drive a vehicle that is too heavy, wide, high or long. Many apply only to certain vehicles, shown by the symbol.</p>" +
        "<p>The same sign with the symbol <strong>greyed out and crossed by black diagonal lines</strong> marks where the ban <strong>ends</strong>.</p>",
      signGroup: "Prohibition signs",
    },
    {
      h: "Every mandatory sign",
      body: "<p>Mandatory signs are <strong>round and blue</strong>. They tell you what you <strong>must do</strong>: which way to drive, which side of an island to pass, or that a path or lane is only for certain road users, such as a cycle path or a footpath.</p>",
      signGroup: "Mandatory signs",
    },
    {
      h: "Every information sign",
      body: "<p>Information signs (anvisningsmärken) are mostly <strong>blue rectangles</strong>. They mark special roads and places and the rules that come with them: motorway, expressway, built-up area, one-way road, pedestrian street, walking-pace zone, bus stop, parking and more. A sign with a red diagonal bar marks where the road type or zone <strong>ends</strong>.</p>",
      signGroup: "Information signs",
    },
    {
      h: "Every direction sign",
      body: "<p>Direction signs (vägvisning) <strong>show the way</strong>: to places and roads, which lane to use before a junction, where lanes are added or end, junction numbers, road numbers and diversions.</p>",
      signGroup: "Direction signs",
    },
    {
      h: "Every service and tourist sign",
      body: "<p>Service signs point to things you may need on the way, such as <strong>fuel, charging, rest areas, food, toilets and places to stay</strong>. Tourist signs show sights and tourist routes.</p>",
      signGroup: "Service and tourist signs",
    },
    {
      h: "Every supplementary plate",
      body: "<p>A supplementary plate (tilläggstavla) is a white plate <strong>under a sign</strong>. It limits or explains that sign: the distance to what the sign shows, how long the stretch is, which times or days it applies, which vehicles it applies to, a fee, a parking disc or a time limit for parking. A plate only applies to the sign it is under.</p>",
      signGroup: "Supplementary plates",
    },
    {
      h: "Every traffic signal",
      body: "<p><strong>Red</strong>: stop. <strong>Red and yellow</strong>: green is coming, but wait. <strong>Green</strong>: drive if the way is clear. <strong>Yellow</strong>: stop, unless you are too close to stop safely. <strong>Flashing yellow</strong>: the lights are not controlling traffic, so follow the signs and take extra care.</p>" +
        "<p>Signals with an <strong>S</strong> or a bar are for buses and trams. Lane signals over the road show whether a lane is open: a <strong>red cross</strong> means the lane is closed to you. <strong>Flashing red lights</strong>, for example at a level crossing or a bridge that opens, mean stop.</p>",
      signGroup: "Traffic signals",
    },
    {
      h: "Every road marking",
      body: "<p>Road markings are lines and symbols on the road. <strong>Lines along the road</strong> divide lanes and show where you may cross: dashed lines may be crossed, a solid line may not. <strong>Lines across the road</strong> show where to stop or give way, and where pedestrians and cyclists cross. Arrows and symbols show which way a lane goes and who it is for.</p>" +
        "<p><strong>Yellow</strong> markings are either temporary (they apply instead of the white ones, for example at roadworks) or ban stopping and parking along the kerb.</p>",
      signGroup: "Road markings",
    },
    {
      h: "Every other traffic device",
      body: "<p>Marker arrows, posts, barriers and closures show the <strong>line of the road</strong> in a sharp bend, an <strong>obstacle</strong> you must pass, or that a road or lane is <strong>closed</strong>.</p>",
      signGroup: "Other traffic devices",
    },
  ],
  keyFacts: [
    'Warning signs are yellow triangles with a red border.',
    'Round red-bordered signs forbid; round blue signs order.',
    'Moose warning sign: lower your speed and watch the verges, especially at dawn and dusk.',
    'At a stop sign you must always stop completely at the stop line.',
    'Give way: stop only if traffic is coming on the road you are entering.',
    'No parking still allows stopping to let passengers off or to load goods; no stopping does not.',
    'The no-overtaking sign does not stop you overtaking a cyclist.',
    'Never cross a solid line on your side; a warning line warns of danger ahead.',
    'Give way to pedestrians on or about to step onto a zebra crossing.',
    'Gångfartsområde: walking pace, give way to pedestrians, park only where marked.',
    'Basic speed limit: 50 km/h in built-up areas, 70 km/h outside.',
    "Warning signs are triangles pointing up. The give-way triangle points down: it is a priority sign.",
  ],
};
