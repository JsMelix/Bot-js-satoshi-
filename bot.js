const SHA256 = require('crypto-js/sha256');

class Bloque {
    constructor(index, timestamp, datos, hashAnterior = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.datos = datos;
        this.hashAnterior = hashAnterior;
        this.hash = this.calcularHash();
        this.nonce = 0; // Para la Minería
    }

    calcularHash() {
        return SHA256(this.index + this.hashAnterior + this.timestamp + JSON.stringify(this.datos) + this.nonce).toString();
    }

    // Mecanismo de Prueba de Trabajo (Minería)
    minarBloque(dificultad) {
        while (this.hash.substring(0, dificultad) !== Array(dificultad + 1).join("0")) {
            this.nonce++;
            this.hash = this.calcularHash();
        }
        console.log("¡Bloque minado!: " + this.hash);
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.crearBloqueGenesis()];
        this.dificultad = 4; // Cuántos ceros debe tener el hash al principio
    }

    crearBloqueGenesis() {
        return new Bloque(0, "01/01/2026", "Bloque Génesis", "0");
    }

    getUltimoBloque() {
        return this.chain[this.chain.length - 1];
    }

    agregarBloque(nuevoBloque) {
        nuevoBloque.hashAnterior = this.getUltimoBloque().hash;
        nuevoBloque.minarBloque(this.dificultad);
        this.chain.push(nuevoBloque);
    }
}

// --- PRUEBA DEL "BITCOIN" ---
let miCripto = new Blockchain();

console.log("Minando bloque 1...");
miCripto.agregarBloque(new Bloque(1, "05/01/2026", { cantidad: 50 }));

console.log("Minando bloque 2...");
miCripto.agregarBloque(new Bloque(2, "06/01/2026", { cantidad: 10 }));
