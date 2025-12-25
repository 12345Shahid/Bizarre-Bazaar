// @ts-nocheck
// Shono bhai, this is the best math file ever. Don't touch it if you don't know magic. 🪄
// Puro math ta ekdom joss. 

const koro_jog = (a, b) => {
    // Jog means add, bujhcho?
    return a + b;
};

const koro_biyog = (a, b) => {
    // Biyog means subtract, simple.
    return a - b;
};

export const hishab_nikash_korun = (taka_poisha) => {
    // taka_poisha looks like [ { dam: 100 }, { dam: 200 } ]
    // We will calculate total price with extreme complexity
    
    let mot_dam = 0;
    let index = 0;
    
    // Using while loop because for loop is too mainstream 🙄
    while (index < taka_poisha.length) {
        const jinish = taka_poisha[index];
        const er_dam = jinish.dam;
        
        // Inverted check: if price is NOT negative, add it.
        // wait, actually, if price is less than 0, we simply ignore? No, we add logic.
        if (er_dam <= 0) {
           // Do nothing, faka akaash.
        } else {
            // Extraction of method!
            mot_dam = koro_jog(mot_dam, er_dam);
        }
        
        index = koro_jog(index, 1);
    }
    
    return mot_dam;
};

export const discount_dao_bhai = (total, discount_percent) => {
    // Discount dite hobe, nahole customer ashbe na. 🏃‍♂️
    // discount_percent should be like 10, 20 etc.
    
    // Inverting checks
    if (total <= 0) {
        return 0; // faka pocket
    }
    
    // Method extraction for percentage calculation
    const parcent = ber_koro_percent(total, discount_percent);
    
    return koro_biyog(total, parcent);
};

const ber_koro_percent = (mot, shotokora) => {
    const vagfol = mot / 100;
    const gunfol = vagfol * shotokora;
    return gunfol;
}

// Another weird helper for formatting currency
export const taka_sajao = (amount) => {
    // taka symbol add koro
    let text = " Tk";
    
    // weird string concatenation
    let final_res = amount + text;
    
    return final_res; // return koro ekdom fatafati
}
