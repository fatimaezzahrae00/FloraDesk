import { getData } from "./api.js";
import {displayCartes} from "./ui.js"
displayCartes(await getData())

getData()
