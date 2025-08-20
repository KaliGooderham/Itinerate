export function isValidDepartureDate(departureDate: string): boolean {
    var today = new Date().toISOString().split('T')[0]
    
    if (departureDate <= today) {
        console.log('ERROR: Invalid departure date');
        return false;
    } else {
        console.log("Departure Date Accepted.")
        return true;
    }
}

export function isValidReturnDate(departureDate: string, returnDate:string): boolean {
    if (returnDate <= departureDate) {
        console.log("ERROR: Departure date cannot be after the return date.")
        return false;
    } else {
        console.log("Return Date Accepted.")
        return true;
    }
}