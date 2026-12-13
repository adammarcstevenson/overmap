import Map from '../Map'

/**
 * @function wrapLng Normalizes a longitude into the range [-180, 180)
 */
function wrapLng(lng: number) {
  return ((((lng + 180) % 360) + 360) % 360) - 180
}

/**
 * @function getLngOffset Gets the longitude distance between the map's <div> center and the user's perceived center
 * (a quarter of the map's width), optionally scaled to a different zoom level than the map's current one.
 *
 * @param {Map} map The Map object
 * @param {number} [zoom] The zoom level to calculate the offset for (defaults to the map's current zoom)
 */
function getLngOffset(map: Map, zoom?: number) {
  const m = map.map
  const bounds = m.getBounds()
  if (!bounds) return 0
  let lngSpan = bounds.getNorthEast().lng() - m.getCenter().lng()
  if (lngSpan < 0) lngSpan += 360 // The map crosses the antimeridian
  let lngOffset = lngSpan / 2
  if (zoom !== undefined) lngOffset *= 2 ** (m.getZoom() - zoom)
  return lngOffset
}

/**
 * @function getDivCenter A function for getting the <div> center of the map, based on a user's perceived center of the map.
 * 
 * @param {Map} map The Map object
 * @param {LatLngLiteral} userCenter The [LatLngLiteral](https://developers.google.com/maps/documentation/javascript/reference/coordinates#LatLngLiteral) object representing the user's perceived center of the map
 * @param {number} [zoom] The zoom level to calculate the center for (defaults to the map's current zoom)
 * 
 * @return {LatLngLiteral} The [LatLngLiteral](https://developers.google.com/maps/documentation/javascript/reference/coordinates#LatLngLiteral) object representing the map's <div> center
 * 
 */
export function getDivCenter(map: Map, userCenter: google.maps.LatLngLiteral, zoom?: number) {
  const lngOffset = getLngOffset(map, zoom)
  const divCenter = { ...userCenter }
  if (map.id === 'map1') { divCenter.lng = wrapLng(divCenter.lng - lngOffset) }
  if (map.id === 'map2') { divCenter.lng = wrapLng(divCenter.lng + lngOffset) }
  return divCenter
}

/**
 * @function getUserCenter A function for getting the user's perceived center of the map, based on the true <div> center of the map.
 * 
 * @param {Map} map The Map object
 * 
 * @return {LatLngLiteral} The [LatLngLiteral](https://developers.google.com/maps/documentation/javascript/reference/coordinates#LatLngLiteral) object representing the user's perceived center of the map
 * 
 */
export function getUserCenter(map: Map) {
  const lngOffset = getLngOffset(map)
  const userCenter = map.getCenter()
  if (map.id === 'map1') { userCenter.lng = wrapLng(userCenter.lng + lngOffset) }
  if (map.id === 'map2') { userCenter.lng = wrapLng(userCenter.lng - lngOffset) }
  return userCenter
}
