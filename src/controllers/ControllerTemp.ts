export type GetData = {
    results: [
    {
      id: number;
      name: string;
      latitude: number;
      longitude: number;
      elevation: number;
      feature_code: string;
      country_code: string;
      admin1_id: number;
      admin2_id: number;
      timezone: string;
      population: number;
      country_id: number;
      country: string;
      admin1: string;
      admin2: string;
    }
  ],
  generationtime_ms: number
}

export type GetTemp =  {
  "latitude": number,
  "longitude": number,
  "generationtime_ms": number,
  "utc_offset_seconds": number,
  "timezone": string,
  "timezone_abbreviation": string,
  "elevation": number,
  "current_units": {
    "time": string,
    "interval": string,
    "temperature_2m": string,
    "apparent_temperature": string,
    "is_day": string,
    "showers": string
  },
  "current": {
    "time": string,
    "interval": number,
    "temperature_2m": number,
    "apparent_temperature": number,
    "is_day": number,
    "showers": number
  }
}


async function searchTemp(city:string): Promise<(GetTemp & { country: string, state: string})| string>{
    const location: Response = await fetch (`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
    const data = await location.json() as GetData

    if (!data.results?.[0]){
      return 'location not found'
    }

    const latitude = data.results[0].latitude
    const longitude= data.results[0].longitude
    const country = data.results[0].country
    const state = data.results[0].admin1

    const temp: Response = await fetch (`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,is_day,showers`)

    const resultTemp = await temp.json() as GetTemp

    return {
      ...resultTemp,
      country: country,
      state: state

    } 
}

export default searchTemp