import { expect, test } from "bun:test";
import { fonamentals, fonamentalsEU, getFonamental, testAcords } from "@/lib/escales";

test("Comprovar fonamentals", 
    () => {
        for (let i = 0; i<fonamentals.length; i++) {
            let x = fonamentals[i]
            if(x.includes("#")) continue;
            expect(getFonamental(x) == i)
        }
    }
)

test("Comprovar acords majors", 
    () => {
        for (let i = 0; i<fonamentals.length; i++) {
            let x = fonamentals[i]
            expect(testAcords(x) == x)
        }
    }
)

test("Comprovar acords menors", 
    () => {
        for (let i = 0; i<fonamentals.length; i++) {
            let x = fonamentals[i]+"m"
            expect(testAcords(x) == x)
        }
    }
)

test("Comprovar acords majors i menors en europea", 
    () => {
        for (let i = 0; i<fonamentals.length; i++) {
            expect(testAcords(fonamentalsEU[i]) == fonamentals[i])
            expect(testAcords(fonamentalsEU[i]+"m") == fonamentals[i]+"m")
            expect(testAcords(fonamentalsEU[i]+"7") == fonamentals[i]+"7")
        }
    }
)

test("Comprovar no acords", 
    ()=> {
        ["hola"].forEach(x=> expect(!testAcords(x)))
    }
)