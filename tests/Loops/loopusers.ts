const testUsers = [
    {name:'Abhi',role:'Architect',company:'ACN'},
    {name:'Preeti',role:'HCM Consultant',company:'UKG'},
    {name:'Shikha',role:'HR',company:'BB'}
]
for (const user of testUsers)
{
    console.log(`${user.name} is a ${user.role} working at ${user.company}`);
}