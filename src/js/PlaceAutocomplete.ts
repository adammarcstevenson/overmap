import { GoogleMapsApi } from './GoogleMapsApiLoader'

export default class PlaceAutocomplete {
  constructor(
    key: string,
    google: GoogleMapsApi,
    input: HTMLInputElement,
    handlers: {
      onAutocompleteSelection: (key: string, userCenter: google.maps.LatLngLiteral) => void
    }
  ) {
    const autocomplete = new google.maps.places.Autocomplete(input, {
      fields: ['geometry'],
      types: ['(cities)']
    })

    // Adds autocomplete event listeners
    autocomplete.addListener('place_changed', () => {
      // The place has no geometry when the user presses Enter without picking a suggestion
      const location = autocomplete.getPlace().geometry?.location
      if (location) handlers.onAutocompleteSelection(key, location.toJSON())
    })
  }
}