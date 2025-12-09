let flight: "indigo" | "airindia" | "emirates";

class Airline {
    constructor(public name:string, public PNR_NO: number){
        this.name= name;
        this.PNR_NO= PNR_NO;
    }
        booking(book:boolean){
            if(book === true){
                console.log(`Your flight with ${this.name} is confirmed. PNR_NO: ${this.PNR_NO}`);
            }else{
                console.log(`Your flight with ${this.name} is not confirmed.`);
            }
        
    }
}

function bookFlight(airline:Airline, seat_available:number){
    if(airline instanceof Airline){
        if(typeof seat_available === "number" && seat_available > 0){
            airline.booking(true);
        } else {
            airline.booking(false);
        }
    }
}

function flightCancellation(airline:Airline, cancel:boolean){
    if(airline instanceof Airline){
        if(cancel === true){
            console.log(`Your flight with ${airline.name} has been cancelled.`);
        } else {
            console.log(`Your flight with ${airline.name} is still confirmed.`);
        }
    }
}