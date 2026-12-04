
import read from "readline";

const rl = read.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tracker = new Map();

function showmenu() {
    console.log("1.Add expense");
    console.log("2.View Expense");
    console.log("3.Update Expense");
    console.log("4.Delete Expense");
    console.log("5.Total");
    console.log("6.Exit");

 rl.question("Choose option: ", (choice) => {
switch (choice) {

 case '1':
 rl.question("Enter name: ", (name) => {
 rl.question("Enter amount: ", (amount) => {

 tracker.set(name, Number(amount));
console.log("Added successfully");
showmenu();
});
});
break;

case '2':
rl.question("Enter name to view: ", (name) => {
 console.log("Amount:", tracker.get(name));
showmenu();
});
break;

 case '3':
 rl.question("Enter name: ", (name) => {
 if (tracker.has(name)) {
 rl.question("Enter new amount: ", (amount) => {
tracker.set(name, Number(amount));
 console.log("Updated");
 showmenu();
});
}
else {
  console.log("Not found");
 showmenu();
  }});
 break;


 case '4':
rl.question("Enter name to delete: ", (name) => {
tracker.delete(name);
console.log("Deleted successfully");
 showmenu();
});
 break;

case '5':

console.log("Total:", total);
showmenu();
 break;

case '6':
rl.close();
break;

default:
 console.log("Invalid choice");
showmenu();
        }
    });
}

showmenu();
