// Livestream Scheduler
// psudocode algorithm
// Author: Ferry

const members = [
    {name: "Bulan", total: 0, lastRole: null, lastWeek: null },
    {name: "Bagas", total: 0, lastRole: null, lastWeek: null },
    {name: "Fabet", total: 0, lastRole: null, lastWeek: null },
    {name: "Praba", total: 0, lastRole: null, lastWeek: null },
    {name: "Wina", total: 0, lastRole: null, lastWeek: null },
    {name: "Edu", total: 0, lastRole: null, lastWeek: null },
    {name: "Lio", total: 0, lastRole: null, lastWeek: null },
    {name: "Ferry", total: 0, lastRole: null, lastWeek: null },
    {name: "Risang", total: 0, lastRole: null, lastWeek: null },
    {name: "Female", total: 0, lastRole: null, lastWeek: null },
    {name: "Sekar", total: 0, lastRole: null, lastWeek: null },
    {name: "Steven", total: 0, lastRole: null, lastWeek: null },
    {name: "Pamzky", total: 0, lastRole: null, lastWeek: null },
    {name: "Pasya", total: 0, lastRole: null, lastWeek: null },
    {name: "Adit", total: 0, lastRole: null, lastWeek: null },
    {name: "Diki", total: 0, lastRole: null, lastWeek: null },
    {name: "Felek", total: 0, lastRole: null, lastWeek: null },
    {name: "Ina", total: 0, lastRole: null, lastWeek: null },
    {name: "Koko", total: 0, lastRole: null, lastWeek: null },
    {name: "Saka", total: 0, lastRole: null, lastWeek: null },
    {name: "Gretto", total: 0, lastRole: null, lastWeek: null },
    {name: "Dipta", total: 0, lastRole: null, lastWeek: null },
    {name: "Rio", total: 0, lastRole: null, lastWeek: null },
]

function getEligibleMembers(currentWeek){
    return members.filter(m => m.lastWeek !== currentWeek-1);
}

function sortByTotalTask(members){
    return members.sort((a,b) => a.total - b.total);
}

function assignRoles(members, Roles, currentWeek){
    return Roles.map((role, index) => {
        const member = members[index];

        member.lastRole =  role;
        member.lastWeek = currentWeek;
        member.total += 1;

        return {
            role,
            name: member.name
        }
    });
}

const currentWeek = 5;
const eligbleMembers = getEligibleMembers(currentWeek);
const sortedMembers = sortByTotalTask(eligbleMembers);

const Roles = ["OBS+PTz", "PJ"];

function assignOneShift(list, currentWeek){
    const operator = list[0];
    const monitoring = list[1];

    operator.lastRole = "OBS+PTz";
    operator.lastWeek = currentWeek;
    operator.total++;

    monitoring.lastRole = "PJ";
    monitoring.lastWeek = currentWeek;
    monitoring.total++;

    return {
        operator: operator.name,
        monitoring: monitoring.name
    }
}

const shift1 = assignOneShift(sortedMembers, currentWeek);
console.log("Shift 1:", shift1);

console.table(
  sortedMembers.map(m => ({
    name: m.name,
    total: m.total,
    lastWeek: m.lastWeek
  }))
);