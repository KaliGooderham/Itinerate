# Notes

## Updates Made Later

- Departure date is not optional, but the option for a one-way trip needs to be added when integrating multi-city travel

## UI/UX Ideas/TODOs

- Figure out a color scheme

## Best Practices

- What kinds of resizing is best-practice and when? px, rem, em

## Questions

- How do React hooks work?
- Have to add in passing up variables? How to "push up" to other components
- `Nested Routes` for changing content inside the page?

## useState

The `set` functions in `useState` can take one of two different types of paramters:

1. A new state value (direct update)
2. A function that receives the previous state and returns the new state (functional update)
    ex. setCount(0);
    ex. setCount((prevCount) => prevCount + 1);
        Where `prevCount` is the state the variable was in before the state change
        Whatever parameter in the arrow function passed into `setCount`, is automatically the previous state,
        so this can be named whatever you like.

## React Hooks

- What are `hooks` in React?
    They are special tools which let you add features wuch as keeping track of data (the state), and doing things when your component
    loads or updates, all from within function components.

## Interface Vs. Type

Interfaces can `extends` other interfaces
Types can do this using `&` and supports union and intersection types

## Resources

Multistep Form Custom Hook: <https://youtu.be/uDCBSnWkuH0?t=1271> <-- also shows different way of passing data

## TILs

- All buttons, by default, are submit buttons. Change the type to `button` if you don't want the form to be submittied (page gets re-rendered with submit).
- `ReactNode` represents all the things React can render

## Plan for Flight/Hotel API Integration

Initial setup is simply going to list the flights which meet certain criteria. Once the user picks one of these ideas, then there will be a Google search link created for them to use. Later on, the prospect of booking through the website itself is going to be the move.
On the trip-summary page, there is going to be a "Find Flights" button which is going to some kind of "/choose-flight" endpoint. when the user hits "Find Flights", the GET request is going to include a call to a function which will take in the user information and ping the API for relavent flights. Once the information is returned, the AI model can decide which flights are going to be best-suited for the user, and will recommend them in that order. On each option of the flights, the AI will create a search URL for the user to follow to find their flight and book through that site. Once that is done, something similar will be done for finding hotels/places to stay. Later additions of booking flights and hotels through the website could be integrated later, but for now just getting a starting point is good enough.
After the user selects a flight/hotel, the system is going to store the information of the flight/hotel in the database to be used when generating an itinerary (which will have help from the AI model).
