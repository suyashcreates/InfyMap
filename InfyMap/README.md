# InfyMap

A private, unofficial Infosys Mysuru campus walking guide. Static files in `dist` run without an application server. The default map uses satellite imagery. Select Simple for a locally drawn reference or Induction photo for the original slide.

## Run and check

Serve `dist` from HTTPS or localhost. Use a phone browser with location enabled. Tap the target to follow your position. Choose a place and use Start live walk to navigate from your GPS position. Dragging pauses camera follow. End walk clears the active subscription. Use the alignment control only when standing at a known map pin.

Run `node test.cjs` for connectivity, shortest routes across all listed pairs, graph continuity, common searches, and slide assets. Run `node gps-test.cjs` to exercise the real navigation logic with simulated sensor updates and errors.

## Sources and maintenance

- `dist/network.js` holds approximate path geometry, a registered campus coordinate transform, and Dijkstra routing. Fewer turns includes the previous edge in its search state. Junction and entrance estimates use the induction plan, supplied screenshots, and visible aerial features. The path names are descriptive. Edit the source graph when a path or entrance is confirmed.
- `dist/places.js` contains 41 place records. Coordinates locate the visible pin. The node ID locates the outdoor approach. A single junction can serve multiple buildings. The public Google Maps links use place identifiers when available.
- `dist/imagery.html` runs Leaflet and Esri Leaflet in a separate sandboxed frame with no location access. It always displays the same campus bounds. The image centre is offset 400 px east and 600 px north from 12.36 N, 76.595 E in Web Mercator at zoom 18. The affine matrix in `dist/infy.css` and the projection in `dist/network.js` must be updated together. Imagery attribution appears on the map. The campus imagery service and Wikimedia images require an internet connection.
- `dist/gallery.js` registers three supplied aerial references over the induction photograph as local fallback imagery. The photo gallery contains 23 Wikimedia Commons records with per-file links and Creative Commons Attribution-ShareAlike credits. The local Magna photo uses the dining slide. Some historical pictures are area references. The supplied YouTube link is listed in About and was not used to identify landmarks.
- `dist/live.js` uses a foreground high-accuracy browser geolocation watch, a temporary origin on the closest graph segment, and route projection for progress. It requires consecutive usable readings to register a detour or arrival. Voice uses the device browser's speech service. The app does not save coordinates or send them to a backend. Only saved and recent place IDs persist in browser storage. No live positions appear in share links.
- `dist/app.js` implements the map, destination picker, route instructions and walk previews. The simulated preview is distinct from live walking. The induction slides contain conflicting schedules. Verify opening hours locally.

## Field validation

The GPS and route tests use simulated inputs. Confirm registration outdoors at GEC 2, the hostel road, the sports grounds and the south entrance. Record observed offsets against building approaches, check walking permissions, and verify food court numbering, hours and hostel allocations before wider use. Satellite imagery can be out of date. The app has no knowledge of temporary closures, restricted areas or indoor routes. Follow signs and campus staff instructions.

See About this map for the public source links and acknowledgments. DM Sans licensing is in `dist/font/OFL.txt`.
