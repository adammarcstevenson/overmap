import { setOptions, importLibrary } from '@googlemaps/js-api-loader'

export type GoogleMapsApi = typeof google

export class GoogleMapsApiLoader {
  public api: typeof google

  async load() {
    setOptions({
      key: process.env.GOOGLE_MAPS_KEY,
      v: 'weekly'
    })
    await Promise.all([importLibrary('maps'), importLibrary('places')])
    this.api = google
  }
}
