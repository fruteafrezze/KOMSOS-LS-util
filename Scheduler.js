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

function sortByTotalTask(getEligibleMembers){
    return members.sort((a,b)=>a.total - b.total);
}

