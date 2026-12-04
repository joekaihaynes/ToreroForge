
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const rl = readline.createInterface({ input, output });

// Pre-made user personalities
const users = [
    { name: "Alex", traits: ["creative", "social", "organized"] },
    { name: "Jordan", traits: ["technical", "quiet", "organized"] },
    { name: "Taylor", traits: ["creative", "adventurous", "social"] },
    { name: "Morgan", traits: ["technical", "competitive", "independent"] },
    { name: "Casey", traits: ["social", "collaborative", "creative"] },
    { name: "Ryan", traits: ["technical", "organized", "collaborative"] },
    { name: "Emma", traits: ["creative", "quiet", "independent"] },
    { name: "Liam", traits: ["competitive", "social", "adventurous"] },
    { name: "Olivia", traits: ["organized", "collaborative", "social"] },
    { name: "Noah", traits: ["technical", "creative", "independent"] },
    { name: "Sophia", traits: ["creative", "organized", "collaborative"] },
    { name: "Lucas", traits: ["adventurous", "technical", "competitive"] },
    { name: "Mia", traits: ["quiet", "organized", "independent"] },
    { name: "Ethan", traits: ["technical", "social", "collaborative"] },
    { name: "Isabella", traits: ["creative", "adventurous", "independent"] },
    { name: "James", traits: ["competitive", "organized", "technical"] },
    { name: "Ava", traits: ["social", "adventurous", "collaborative"] },
    { name: "Benjamin", traits: ["quiet", "technical", "independent"] },
    { name: "Charlotte", traits: ["creative", "competitive", "organized"] },
    { name: "Henry", traits: ["adventurous", "independent", "competitive"] },
    { name: "Amelia", traits: ["quiet", "creative", "collaborative"] },
    { name: "Daniel", traits: ["technical", "creative", "collaborative"] },
    { name: "Harper", traits: ["organized", "adventurous", "social"] },
    { name: "Jack", traits: ["competitive", "social", "technical"] },
    { name: "Evelyn", traits: ["independent", "organized", "creative"] },
    { name: "Sebastian", traits: ["quiet", "competitive", "technical"] },
    { name: "Abigail", traits: ["collaborative", "competitive", "organized"] },
    { name: "Michael", traits: ["adventurous", "creative", "technical"] },
    { name: "Emily", traits: ["social", "independent", "creative"] },
    { name: "William", traits: ["quiet", "collaborative", "organized"] }
];

// Available personality traits
const traitChoices = [
    "creative",
    "social",
    "organized",
    "technical",
    "quiet",
    "adventurous",
    "competitive",
    "independent",
    "collaborative"
];

// Available skills
const skillChoices = [
    "JavaScript",
    "Python",
    "HTML/CSS",
    "Java",
    "C++",
    "UI/UX Design",
    "CAD",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Data Analysis",
    "Research",
    "Public Speaking",
    "Marketing",
    "Project Management",
    "Woodworking"
];

// Pre-made projects with desired traits and skills
const projects = [
    {
        name: "ToreroForge Dev Team",
        traits: ["technical", "creative", "collaborative"],
        skills: ["JavaScript", "HTML/CSS", "UI/UX Design"]
    },
    {
        name: "Robotics Club",
        traits: ["technical", "competitive", "collaborative"],
        skills: ["C++", "Electrical Engineering", "Mechanical Engineering"]
    },
    {
        name: "Campus Sustainability Project",
        traits: ["creative", "organized", "collaborative"],
        skills: ["Research", "Data Analysis", "Project Management"]
    },
    {
        name: "Wood Shop Design Team",
        traits: ["creative", "technical", "independent"],
        skills: ["Woodworking", "CAD", "Mechanical Engineering"]
    },
    {
        name: "Student Startup Team",
        traits: ["competitive", "creative", "social"],
        skills: ["Marketing", "Public Speaking", "Project Management"]
    },
    {
        name: "Game Development Team",
        traits: ["creative", "technical", "quiet"],
        skills: ["C++", "Java", "UI/UX Design"]
    },
    {
        name: "Engineering Design Competition",
        traits: ["technical", "competitive", "organized"],
        skills: ["CAD", "Mechanical Engineering", "Electrical Engineering"]
    },
    {
        name: "Campus Website Redesign",
        traits: ["creative", "independent", "organized"],
        skills: ["JavaScript", "HTML/CSS", "UI/UX Design"]
    },
    {
        name: "Community Outreach Program",
        traits: ["social", "organized", "collaborative"],
        skills: ["Public Speaking", "Marketing", "Project Management"]
    },
    {
        name: "Cybersecurity Research",
        traits: ["technical", "quiet", "independent"],
        skills: ["Python", "C++", "Research"]
    },
    {
        name: "Campus Data Analytics",
        traits: ["technical", "organized", "quiet"],
        skills: ["Python", "Data Analysis", "Research"]
    },
    {
        name: "AI Research Project",
        traits: ["technical", "organized", "independent"],
        skills: ["Python", "Data Analysis", "Research"]
    },
    {
        name: "Hackathon Team",
        traits: ["technical", "competitive", "creative"],
        skills: ["JavaScript", "Python", "Java"]
    },
    {
        name: "Campus Event Planning",
        traits: ["social", "organized", "creative"],
        skills: ["Marketing", "Public Speaking", "Project Management"]
    },
    {
        name: "Renewable Energy Project",
        traits: ["technical", "adventurous", "collaborative"],
        skills: ["Electrical Engineering", "CAD", "Research"]
    }
];

// Project matching weights
const SKILL_WEIGHT = 0.7;
const TRAIT_WEIGHT = 0.3;

// Multiple-choice input function
async function chooseOption(number, selected, choices, type) {
    console.log(`\nChoose ${type} ${number}:`);

    choices.forEach((choice, index) => {
        const alreadySelected = selected.includes(choice)
            ? " (already selected)"
            : "";

        console.log(`${index + 1}. ${choice}${alreadySelected}`);
    });

    while (true) {
        const answer = await rl.question("\nEnter a number: ");
        const choice = Number(answer);

        // Check for invalid input
        if (
            !Number.isInteger(choice) ||
            choice < 1 ||
            choice > choices.length
        ) {
            console.log(
                `Invalid choice. Enter a number from 1-${choices.length}.`
            );
            continue;
        }

        const selectedOption = choices[choice - 1];

        // Prevent duplicate selections
        if (selected.includes(selectedOption)) {
            console.log(
                "You already selected that option. Choose another."
            );
            continue;
        }

        return selectedOption;
    }
}

// Calculate the percentage of matching attributes
function calculateSimilarity(userChoices, targetChoices) {
    let matches = 0;

    if (targetChoices.length === 0) {
        return 0;
    }

    for (const choice of userChoices) {
        if (targetChoices.includes(choice)) {
            matches++;
        }
    }

    return (matches / targetChoices.length) * 100;
}

// Find matching people
function matchPeople(userTraits) {
    const results = [];

    for (const person of users) {
        const similarity = calculateSimilarity(
            userTraits,
            person.traits
        );

        const sharedTraits = userTraits.filter(
            trait => person.traits.includes(trait)
        );

        results.push({
            name: person.name,
            traits: person.traits,
            sharedTraits: sharedTraits,
            similarity: similarity
        });
    }

    // Sort highest match first
    results.sort((a, b) => b.similarity - a.similarity);

    return results;
}

// Find matching projects
function matchProjects(userTraits, userSkills) {
    const results = [];

    for (const project of projects) {

        // Calculate personality match
        const traitScore = calculateSimilarity(
            userTraits,
            project.traits
        );

        // Calculate skill match
        const skillScore = calculateSimilarity(
            userSkills,
            project.skills
        );

        // Weighted project similarity
        const similarity =
            (skillScore * SKILL_WEIGHT) +
            (traitScore * TRAIT_WEIGHT);

        // Identify matching skills
        const sharedSkills = userSkills.filter(
            skill => project.skills.includes(skill)
        );

        // Identify skills the user does not have
        const missingSkills = project.skills.filter(
            skill => !userSkills.includes(skill)
        );

        results.push({
            name: project.name,
            traits: project.traits,
            skills: project.skills,
            sharedSkills: sharedSkills,
            missingSkills: missingSkills,
            traitScore: traitScore,
            skillScore: skillScore,
            similarity: similarity
        });
    }

    // Sort highest match first
    results.sort((a, b) => b.similarity - a.similarity);

    return results;
}

// Main program
async function main() {

    console.log("========================================");
    console.log("        TOREROFORGE MATCH ENGINE");
    console.log("========================================");
    console.log("Find potential teammates and projects.");
    console.log(`${users.length} available user profiles`);
    console.log(`${projects.length} available projects`);

    const userTraits = [];
    const userSkills = [];

    // Ask for three personality traits
    console.log("\nPART 1: PERSONALITY TRAITS");
    console.log("Select three traits that describe you.");

    for (let i = 1; i <= 3; i++) {
        userTraits.push(
            await chooseOption(
                i,
                userTraits,
                traitChoices,
                "Trait"
            )
        );
    }

    // Ask for three skills
    console.log("\nPART 2: YOUR SKILLS");
    console.log("Select three skills that you have.");

    for (let i = 1; i <= 3; i++) {
        userSkills.push(
            await chooseOption(
                i,
                userSkills,
                skillChoices,
                "Skill"
            )
        );
    }

    // Generate recommendations
    const peopleResults = matchPeople(userTraits);
    const projectResults = matchProjects(userTraits, userSkills);

    // Display user profile
    console.log("\n========================================");
    console.log("YOUR PROFILE");
    console.log("========================================");

    console.log("Personality Traits: " + userTraits.join(", "));
    console.log("Skills: " + userSkills.join(", "));

    // Display top five recommended people
    console.log("\n========================================");
    console.log("TOP 5 RECOMMENDED PEOPLE");
    console.log("========================================");

    let personRank = 1;

    for (const person of peopleResults.slice(0, 5)) {

        console.log(
            `${personRank}. ${person.name} - ${person.similarity.toFixed(0)}% match`
        );

        console.log(
            `   Traits: ${person.traits.join(", ")}`
        );

        console.log(
            `   Shared Traits: ${person.sharedTraits.join(", ") || "None"}`
        );

        console.log("");

        personRank++;
    }

    // Display top five recommended projects
    console.log("========================================");
    console.log("TOP 5 RECOMMENDED PROJECTS");
    console.log("========================================");

    let projectRank = 1;

    for (const project of projectResults.slice(0, 5)) {

        console.log(
            `${projectRank}. ${project.name} - ${project.similarity.toFixed(0)}% match`
        );

        console.log(
            `   Skill Match: ${project.skillScore.toFixed(0)}%`
        );

        console.log(
            `   Personality Match: ${project.traitScore.toFixed(0)}%`
        );

        console.log(
            `   Desired Traits: ${project.traits.join(", ")}`
        );

        console.log(
            `   Desired Skills: ${project.skills.join(", ")}`
        );

        console.log(
            `   Matching Skills: ${project.sharedSkills.join(", ") || "None"}`
        );

        console.log(
            `   Missing Skills: ${project.missingSkills.join(", ") || "None"}`
        );

        console.log("");

        projectRank++;
    }

    // Display highest-ranked recommendations
    console.log("========================================");
    console.log("YOUR BEST MATCHES");
    console.log("========================================");

    if (peopleResults[0].similarity > 0) {
        console.log(
            `Best Person Match: ${peopleResults[0].name} (${peopleResults[0].similarity.toFixed(0)}%)`
        );
    } else {
        console.log("No matching people found.");
    }

    if (projectResults[0].similarity > 0) {
        console.log(
            `Best Project Match: ${projectResults[0].name} (${projectResults[0].similarity.toFixed(0)}%)`
        );
    } else {
        console.log("No matching projects found.");
    }

    console.log("========================================");
    console.log("Thank you for using ToreroForge!");
}

// Run the program
main()
    .catch(error => {
        console.error("An error occurred:", error.message);
    })
    .finally(() => {
        rl.close();
    });
