import PlacesAutocomplete from "react-places-autocomplete";

// Documentation: https://www.npmjs.com/package/react-places-autocomplete
// Video used for Component: https://www.youtube.com/watch?v=uJYqQdnw8LE
// Autocomplete Options: https://developers.google.com/maps/documentation/javascript/examples/places-autocomplete#:~:text=Send%20feedback-,Place%20Autocomplete,-bookmark_border

/**
 * --- Options for `types` in interface ---
 *  - ["(cities)"]
 *  - ["address"]
 *  - ["establishment"]
 *  - ["geocode"]
 *  - ["(regions)"]
 *  - [] for all
 * 
 * --- Example Implementation ---
 * <AutocompleteLocation
        location={from_location}
        setLocation={setFromLocation}
        types={["(cities)"]}
    />
 */
interface Props {
  location: string;
  setLocation: React.Dispatch<React.SetStateAction<string>>;
  types: string[];
}

function AutocompleteLocation({ location, setLocation, types }: Props) {
  const searchOptions = {
    // this list could include 'address' (no parenthesies) if I wanted addresses as well.
    types: types,
  };
  return (
    <div className="total_width">
      <PlacesAutocomplete
        value={location}
        onChange={setLocation}
        onSelect={(value: string) => {
          setLocation(value);
        }}
        searchOptions={searchOptions}
      >
        {/* render prompt function as child */}
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <div className="total_width">
            <div className="input_field location total_width">
              <div className="text_align_center">
                <i className="fa fa-search"></i>
              </div>
              {/* https://www.w3schools.com/css/css_dropdowns.asp */}
              <input
                {...getInputProps({ placeholder: "Location..." })}
                className="no_border width80 background_base"
              />
            </div>

            <div className="location-dropdown">
              {loading ? <div>...Loading</div> : null}
              {/* mapping suggestions for the user and customizing how exactly it is displayed... */}
              {suggestions.map((suggestion) => {
                const style = {
                  // backgroundColor: suggestion.active ? "#41b6e6" : "#fff",
                };
                return (
                  // find explaination of this on documentation
                  <div className="autocomplete-location">
                    <div
                      {...getSuggestionItemProps(suggestion, { style })}
                      className="location-autofill"
                    >
                      {suggestion.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </PlacesAutocomplete>
    </div>
  );
}

export default AutocompleteLocation;

// import PlacesAutocomplete from "react-places-autocomplete";

// // Documentation: https://www.npmjs.com/package/react-places-autocomplete
// // Video used for Component: https://www.youtube.com/watch?v=uJYqQdnw8LE
// // Autocomplete Options: https://developers.google.com/maps/documentation/javascript/examples/places-autocomplete#:~:text=Send%20feedback-,Place%20Autocomplete,-bookmark_border

// /**
//  * --- Options for `types` in interface ---
//  *  - ["(cities)"]
//  *  - ["address"]
//  *  - ["establishment"]
//  *  - ["geocode"]
//  *  - ["(regions)"]
//  *  - [] for all
//  *
//  * --- Example Implementation ---
//  * <AutocompleteLocation
//         location={from_location}
//         setLocation={setFromLocation}
//         types={["(cities)"]}
//     />
//  */
// interface Props {
//   location: string;
//   setLocation: React.Dispatch<React.SetStateAction<string>>;
//   types: string[];
// }

// function AutocompleteLocation({ location, setLocation, types }: Props) {
//   const searchOptions = {
//     // this list could include 'address' (no parenthesies) if I wanted addresses as well.
//     types: types,
//   };
//   return (
//     <div className="total_width">
//       <PlacesAutocomplete
//         value={location}
//         onChange={setLocation}
//         onSelect={(value: string) => {
//           setLocation(value);
//         }}
//         searchOptions={searchOptions}
//       >
//         {/* render prompt function as child */}
//         {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
//           <div className="location input_field total_width">
//             <div className="text_align_center">
//               <i className="fa fa-search"></i>
//             </div>
//             {/* https://www.w3schools.com/css/css_dropdowns.asp */}
//             <input
//               {...getInputProps({ placeholder: "type location" })}
//               className="no_border width80 background_base"
//             />
//             <div>
//               {loading ? <div>...Loading</div> : null}
//               {/* mapping suggestions for the user and customizing how exactly it is displayed... */}
//               {suggestions.map((suggestion) => {
//                 const style = {
//                   backgroundColor: suggestion.active ? "#41b6e6" : "#fff",
//                 };
//                 return (
//                   // find explaination of this on documentation
//                   <div
//                     {...getSuggestionItemProps(suggestion, { style })}
//                     className="location-dropdown"
//                   >
//                     {suggestion.description}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </PlacesAutocomplete>
//     </div>
//   );
// }

// export default AutocompleteLocation;
