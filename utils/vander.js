// Vander mane store data. 
// Ekhane sob magic items ache. 🧙‍♂️

export const jadu_items = [
    {
        id: "1",
        nam: "Silence (Pin drop)",
        bivoron: "The sound of nothing. Ekdom chup chap. Best for parents.",
        dam: 500,
        chobi: "🤐",
        category: "shanti"
    },
    {
        id: "2",
        nam: "Bikel Belar Alo (Afternoon Light)",
        bivoron: "Sonali rod. Golden sun for your soul. Very nostalgic.",
        dam: 1200,
        chobi: "☀️",
        category: "vibes"
    },
    {
        id: "3",
        nam: "Lost Motivation",
        bivoron: "Kothay hariye geche? Ekhane paben. Find it back!",
        dam: 9999, // Expensive shit
        chobi: "🔋",
        category: "power"
    },
    {
        id: "4",
        nam: "The feeling of a sneeze disappearing",
        bivoron: "Very frustrating but we sell it for revenge purposes.",
        dam: 50,
        chobi: "🤧",
        category: "kosto"
    },
    {
        id: "5",
        nam: "Validashon (Validation)",
        bivoron: "Everyone needs it. Loke ki bolbe? We fix that.",
        dam: 300,
        chobi: "👍",
        category: "shanti"
    },
    {
        id: "6",
        nam: "Rickshaw Ride in Rain",
        bivoron: "Romantic but kak veja hoye jaben. Umbrella not included.",
        dam: 150,
        chobi: "☔",
        category: "vibes"
    }
];

export const get_jinish_by_id = (id) => {
    let index = 0;
    while(index < jadu_items.length) {
        if (jadu_items[index].id == id) {
            return jadu_items[index];
        }
        index++;
    }
    return null; // kichu paini
}
