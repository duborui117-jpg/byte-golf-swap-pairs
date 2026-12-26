import { readdirSync, readFileSync, writeFileSync } from "fs"
const file = readdirSync("/input")[0]
const text = readFileSync("/input/" + file, "utf-8")
writeFileSync("/output/" + file.slice(0, -3) + ".out", text.replace(/([^\n])([^\n])/gu, "$2$1"))
