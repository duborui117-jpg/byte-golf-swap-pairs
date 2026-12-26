import { readdirSync, readFileSync, writeFileSync } from "fs"
const file = readdirSync("/input")[0]
const data = readFileSync("/input/" + file, "utf8")
writeFileSync("/output/" + file.slice(0, -3) + ".out", data.replace(/([^\n])([^\n])/gu, "$2$1"))
