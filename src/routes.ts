import express, { type Router, type Request, type Response } from "express"
import searchTemp from "./controllers/ControllerTemp.js"

const route: Router =  express.Router()

type BodyRequest = {
    "city": string
}

route.post('/Get-Temp', async (req: Request<{}, {}, BodyRequest>, res:Response) => {
    const {city} = req.body
    
    if (!city){
        return res.status(400).json({
            "error": "city is require"
        })
    }
    
    const search = await searchTemp(city)

    if (typeof search === 'string'){
        return res.status(404).json({
            error: search
        })
    }

    const jsonFormated = {
        "City": city,
        "Country": search.country,
        "state": search.state,
        "Temperature": `${search.current.temperature_2m}${search.current_units.temperature_2m}`,
        "Apparent temperature": `${search.current.apparent_temperature}${search.current_units.apparent_temperature}`,
        "period": `${search.current.is_day > 0 ? "day" : "night"}`, 
        "weather": `${search.current.showers > 0 ? "rainy" : "clear weather"}`
    }

    return res.status(200).json(jsonFormated)
})


export default route