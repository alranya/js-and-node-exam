
import read from "readline";

const rl = read.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tracker = new Map();

function showmenu() {

    console.log("\n===== Expense Tracker =====");
    console.log("1. Add Expense");
    console.log("2. View Expenses");
    console.log("3. Update Expense");
    console.log("4. Delete Expense");
    console.log("5. Show Total Expenses");
    console.log("6. Exit");

    rl.question("Choose an option: ", (choice) => {

        switch (choice) {

            case '1':
                rl.question("Enter description: ", (name) => {
                    rl.question("Enter amount: ", (amount) => {

                        tracker.set(name, Number(amount));

                        console.log("Expense added successfully");
                        showmenu();
                    });
                });
                break;

            case '2':
                console.log("\nAll Expenses:");

                for (let [name, amount] of tracker) {
                    console.log(name, ":", amount);
                }

                showmenu();
                break;

            case '3':
                rl.question("Enter description to update: ", (name) => {

                    if (tracker.has(name)) {

                        rl.question("Enter new amount: ", (amount) => {

                            tracker.set(name, Number(amount));

                            console.log("Expense updated");
                            showmenu();
                        });

                    } else {
                        console.log("Expense not found");
                        showmenu();
                    }
                });
                break;

            case '4':
                rl.question("Enter description to delete: ", (name) => {

                    if (tracker.has(name)) {
                        tracker.delete(name);
                        console.log("Expense deleted");
                    } else {
                        console.log("Expense not found");
                    }

                    showmenu();
                });
                break;

            case '5':
                let total = 0;

                for (let amount of tracker.values()) {
                    total = total + amount;
                }

                console.log("Total Expenses:", total);
                showmenu();
                break;

            case '6':
                console.log("Thank you!");
                rl.close();
                break;

            default:
                console.log("Invalid choice");
                showmenu();
        }
    });
}

showmenu();
