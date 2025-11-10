
export const runtimes = [
    {
        language: "javascript",
        version: "18.15.0",
        aliases: ["node-javascript", "node-js", "javascript", "js"],
        runtime: "node"
    },
    {
        language: "python",
        version: "3.10.0",
        aliases: ["py", "py3", "python3", "python3.10"],

    },
    {
        language: "c++",
        version: "10.2.0",
        aliases: ["cpp", "g++"],
        runtime: "gcc"
    },
    {
        language: "java",
        version: "15.0.2",
        aliases: [],
    }
];


export const boilerplate: Boilerplate = {
    'python': `import sys

# Đọc toàn bộ input từ stdin
input_string = sys.stdin.read()

# Bắt đầu code của bạn tại đây
# Ví dụ:
# lines = input_string.strip().split('\n')
# print(lines)`,
    'javascript': `const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
});

let inputLines = [];

rl.on('line', (line) => {
    inputLines.push(line);
});

rl.on('close', () => {
    // Input của bạn sẽ nằm trong mảng 'inputLines'
    // Ví dụ: console.log(inputLines.join('\n'));
    // Bắt đầu code của bạn tại đây
});`,
    'java': `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        StringBuilder inputBuilder = new StringBuilder();
        while(scanner.hasNextLine()) {
            inputBuilder.append(scanner.nextLine()).append("\n");
        }
        String inputString = inputBuilder.toString().trim();
        // Bắt đầu code của bạn tại đây
        // Ví dụ: System.out.println(inputString);
    }
}`,
    'cpp': `#include <iostream>
#include <string>

int main() {
    std::string inputString;
    std::string line;
    while (std::getline(std::cin, line)) {
        inputString += line + "\n";
    }
    // Bắt đầu code của bạn tại đây
    // Ví dụ: std::cout << inputString;
    return 0;
}`,
};

interface Boilerplate {
    [key: string]: string
};