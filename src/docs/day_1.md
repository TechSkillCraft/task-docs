# Day_1 Program – Explanation With Code

Write a program that **takes the user's name and date of birth using dialog boxes and then calculates and displays their age. using java GUI concepts**

---

## So lets go

**✔ 1. Imports**

Brings in all necessary classes for dialogs, date handling, and format error detection.

```java
import javax.swing.JOptionPane;
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeParseException;
```

---

**✔ 2. Name Input**

This code asks the user to enter their name and then shows a greeting message with that name.

```java
String name = JOptionPane.showInputDialog("Enter your name");
if (name != null) {
    JOptionPane.showMessageDialog(null, "Hello " + name + " how are you?");
}
```

![Demo Image](/task-docs/images/i1.png)
![Demo Image](/task-docs/images/i2.png)

---

**✔ 3. DOB Input**

Prompts the user to enter their date of birth in **YYYY-MM-DD** format. program stops if dobstr not enterd in correct order

```java
String dobStr = JOptionPane.showInputDialog("Enter your date of birth (YYYY-MM-DD)");
if (dobStr == null) {
    return;
}
```

![Demo Image](/task-docs/images/i3.png)

---

**✔ 4. Parse DOB**

The first line converts a string **dobStr** into a **LocalDate** object representing the date of birth.
The second line gets today’s date as a LocalDate object so you can compare or calculate the difference between the two dates.

```java
LocalDate dob = LocalDate.parse(dobStr);
LocalDate today = LocalDate.now();
```

---

**✔ 5. Validate Date**

This if loop checks whether the entered date is not in the future.

```java
if (dob.isAfter(today)) {
    JOptionPane.showMessageDialog(null, "Invalid: Date of birth is in the future!");
}
```

---

**✔ 6. Calculate Age**

This part computes the user's age in years, months, and days using the difference between DOB and today's date.

```java
Period age = Period.between(dob, today);
int years = age.getYears();
int months = age.getMonths();
int days = age.getDays();
```

---

**✔ 7. Show Result**

Displays the calculated age to the user in a message dialog.

```java
JOptionPane.showMessageDialog(
    null,
    "You are " + years + " years, " + months + " months and " + days + " days old."
);
```

![Demo Image](/task-docs/images/i4.png)

---

**✔ 8. Error Handling**

Catches invalid date formats and shows a warning message to enter the date correctly.

```java
} catch (DateTimeParseException e) {
    JOptionPane.showMessageDialog(null, "Invalid date format. Please use YYYY-MM-DD.");
}
```

---

## ✔ Complete Program (Reference Only)

```java
package package_1;

import javax.swing.JOptionPane;
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeParseException;

public class Day_1 {
    public static void main(String[] args) {
        String name = JOptionPane.showInputDialog("Enter your name");
        if (name != null) {
            JOptionPane.showMessageDialog(null, "Hello " + name + " how are you?");
        }

        String dobStr = JOptionPane.showInputDialog("Enter your date of birth (YYYY-MM-DD)");
        if (dobStr == null) {
        	return;
        }

        try {
            LocalDate dob = LocalDate.parse(dobStr);  // parse input
            LocalDate today = LocalDate.now();
            if (dob.isAfter(today)) {
                JOptionPane.showMessageDialog(null, "Invalid: Date of birth is in the future!");
            } else {
                Period age = Period.between(dob, today);
                int years = age.getYears();
                int months = age.getMonths();
                int days = age.getDays();

                JOptionPane.showMessageDialog(
                    null,
                    "You are " + years + " years, " + months + " months and " + days + " days old."
                );
            }
        } catch (DateTimeParseException e) {
            JOptionPane.showMessageDialog(null, "Invalid date format. Please use YYYY-MM-DD.");
        }
    }
}

```
