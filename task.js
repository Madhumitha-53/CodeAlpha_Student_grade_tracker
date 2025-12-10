import java.util.*;

class Student {
    String name;
    int score;

    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }
}

public class GradeTracker {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        ArrayList<Student> students = new ArrayList<>();

        while (true) {
            System.out.println("\n===== STUDENT GRADE TRACKER =====");
            System.out.println("1. Add Student");
            System.out.println("2. View Summary Report");
            System.out.println("3. Exit");
            System.out.print("Enter choice: ");
            int choice = sc.nextInt();

            switch (choice) {
                case 1:
                    sc.nextLine(); 
                    System.out.print("Enter student name: ");
                    String name = sc.nextLine();
                    System.out.print("Enter score (0–100): ");
                    int score = sc.nextInt();
                    students.add(new Student(name, score));
                    System.out.println("Student Added!");
                    break;

                case 2:
                    if (students.isEmpty()) {
                        System.out.println("No data available!");
                        break;
                    }

                    int total = 0;
                    int highest = Integer.MIN_VALUE;
                    int lowest = Integer.MAX_VALUE;
                    Student highStudent = null;
                    Student lowStudent = null;

                    System.out.println("\n---- Student Scores ----");
                    for (Student s : students) {
                        System.out.println(s.name + ": " + s.score);
                        total += s.score;

                        if (s.score > highest) {
                            highest = s.score;
                            highStudent = s;
                        }
                        if (s.score < lowest) {
                            lowest = s.score;
                            lowStudent = s;
                        }
                    }

                    double avg = total / (double) students.size();

                    System.out.println("\n---- Summary Report ----");
                    System.out.println("Total Students: " + students.size());
                    System.out.println("Average Score: " + avg);
                    System.out.println("Highest Score: " + highStudent.name + " → " + highest);
                    System.out.println("Lowest Score: " + lowStudent.name + " → " + lowest);
                    break;

                case 3:
                    System.out.println("Exiting program...");
                    return;

                default:
                    System.out.println("Invalid choice!");
            }
        }
    }
}
