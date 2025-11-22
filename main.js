
//============================================= three object ===================================================================

const employee1 = {
    name :"Ahmed",
    age : 28 ,
    jobTitle: "Frontend Developer",
    isManager: false,
    location:{
        country:"Egypt",
        city:"Cairo"
    },
    skills:["HTML","CSS","JavaScript", "React"],
    salary:[8000,8500,9000]

};


const employee2 = {
    name :"mona",
    age : 32 ,
    jobTitle: "Prodact Manager",
    isManager: true,
    location:{
        country:"Egypt",
        city:"Alexandria"
    },
    skills:["Communication","Roadmapping","UX", "Leadership"],
    salary:[12000,12500,13000]

};


const employee3 = {
    name :"samir",
    age : 26 ,
    jobTitle: "Data Analyst",
    isManager: false,
    location:{
        country:"Egypt",
        city:"Giza"
    },
    skills:["SQL","Exel","Python", "Tableau"],
    salary:[7000,7200,7400]

};

//============================================= array allEmployees ===================================================================

const allEmployees = [employee1,employee2,employee3]


//============================================= متوسط الراتب لكل موظف ===================================================================

var totalemployee1 = employee1.salary[0]+employee1.salary[1]+employee1.salary[2]
var avg = totalemployee1 / employee1.salary.length

var totalemployee2 = employee2.salary[0]+employee2.salary[1]+employee2.salary[2]
var avg = totalemployee2 / employee2.salary.length

var totalemployee3 = employee3.salary[0]+employee3.salary[1]+employee3.salary[2]
var avg = totalemployee3 / employee3.salary.length

//============================================= console ===================================================================
// 1-اسم الموظف ووظيفته 
console.log(employee1.name + " :" + employee1.jobTitle );
// 2- هل هو مانجير ولا لا 
console.log("هل هو Manager ؟",employee1.isManager);
// 3- عدد المهارات 
console.log("عدد المهارات :",employee1.skills.length);
// 4-متوسط الراتب 
console.log("متوسط الراتب:",totalemployee1);
// 5-راتب الموظف الاول علي مدار شهرين 
var totalMonthOneAndTwo = employee1.salary[0]+employee1.salary[1]
console.log("راتب الموظف الاول علي مدار شهرين:",totalMonthOneAndTwo)


console.log(" ___________________________________________________");


// 1-اسم الموظف ووظيفته 
console.log(employee2.name + " :" + employee2.jobTitle );
// 2- هل هو مانجير ولا لا 
console.log("هل هو Manager ؟",employee2.isManager);
// 3- عدد المهارات 
console.log("عدد المهارات :",employee1.skills.length);
// 4-متوسط الراتب 
console.log("متوسط الراتب:",totalemployee2);

console.log(" ____________________________________________________");

// 1-اسم الموظف ووظيفته 
console.log(employee3.name + " :" + employee3.jobTitle );
// 2- هل هو مانجير ولا لا 
console.log("هل هو Manager ؟",employee3.isManager);
// 3- عدد المهارات 
console.log("عدد المهارات :",employee3.skills.length);
// 4-متوسط الراتب 
console.log("متوسط الراتب:",totalemployee3);

console.log(" _______________________________________________________");

// 6- مجموع الرواتب 
var totalCompanySalary = totalemployee1 + totalemployee2 +totalemployee3
console.log("مجموع الرواتب : ", totalCompanySalary );

console.log(" _____________________________________________________");


// 7-نوع البيانات 
console.log("نوع البيان name : ", typeof employee1.name);

console.log("نوع البيان age : ", typeof employee1.age);

console.log("نوع البيان jobTitle : ", typeof employee1.jobTitle);

console.log("نوع البيان isManager : ", typeof employee1.isManager);

console.log("نوع البيان location : ", typeof employee1.location);

console.log("نوع البيان skills : ", typeof employee1.skills);

console.log("نوع البيان salary : ", typeof employee1.salary);

console.log("________________________________________________________ ");

//============================================= Bonus challenge ===================================================================

const result = allEmployees.map(emp =>
`Hi, My Name Is ${emp.name} And I Am ${emp.age} Years Old | ` +
`I Work As A ${emp.jobTitle} | My Salary Is ${emp.salary[2]} | ` +
`I Live In ${emp.location.city} ${emp.location.country} | ` +
`And I Am A Manager ${emp.isManager} | ` +
`My Skills Is ${emp.skills.length}.`
);

console.log(result.join("\n"));