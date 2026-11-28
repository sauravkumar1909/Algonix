const generateCode = (code, language, input) => {
    const declarations = language === 'c++' ? code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '') : code;
    if (/\bmain\s*\(/.test(declarations)) return code;

    if (language === 'c++' && /\bnextGreaterElement\s*\(/.test(declarations)) {
        const receiver = /\b(?:class|struct)\s+Solution\b/.test(declarations) ? 'Solution{}.' : '';
        return `#include <bits/stdc++.h>
using namespace std;
${code}

int main() {
    int n;
    if (!(cin >> n) || n < 0) return 1;
    vector<int> nums(n);
    for (int& value : nums) if (!(cin >> value)) return 1;
    const auto result = ${receiver}nextGreaterElement(nums);
    for (size_t i = 0; i < result.size(); ++i) {
        if (i) cout << ' ';
        cout << result[i];
    }
    cout << '\\n';
}
`;
    }

    if (!/\blongestSubarray\s*\(/.test(code) ||
        /\b(?:process\.stdin|readline|readFileSync)\b/.test(code) ||
        !/^\s*\{/.test(input)) return code;

    if (language === "javascript") {

        return `
${code}

const input = ${JSON.stringify(input)};
const data = JSON.parse(input);

const nums = data.nums;
const k = data.k;

console.log(longestSubarray(nums, k));
`;
    }

    if (language === "java") {

        return `
import java.util.*;

${code}

public class Main {

    public static void main(String[] args) {

        String input = ${JSON.stringify(input)};

        int numsStart = input.indexOf("[");
        int numsEnd = input.indexOf("]");

        String numsString =
            input.substring(numsStart + 1, numsEnd);

        String remaining =
            input.substring(numsEnd + 1);

        int colon = remaining.indexOf(":");

        String kString =
            remaining.substring(colon + 1)
                     .replaceAll("[^0-9-]", "");

        long k = Long.parseLong(kString);

        String[] values =
            numsString.trim().isEmpty()
            ? new String[0]
            : numsString.split(",");

        int[] nums = new int[values.length];

        for (int i = 0; i < values.length; i++) {
            nums[i] = Integer.parseInt(values[i].trim());
        }

        Solution solution = new Solution();

        System.out.println(
            solution.longestSubarray(nums, k)
        );
    }
}
`;
    }

    if (language === "c++") {

        return `
#include <bits/stdc++.h>
using namespace std;

${code}

int main() {

    string input = ${JSON.stringify(input)};

    size_t numsStart = input.find("[");
    size_t numsEnd = input.find("]");

    string numsString =
        input.substr(
            numsStart + 1,
            numsEnd - numsStart - 1
        );

    size_t kPosition =
        input.find(":", numsEnd);

    string kString =
        input.substr(kPosition + 1);

    long long k = stoll(kString);

    vector<int> nums;

    string value;
    stringstream ss(numsString);

    while (getline(ss, value, ',')) {

        if (!value.empty()) {
            nums.push_back(stoi(value));
        }
    }

    Solution solution;

    cout << solution.longestSubarray(nums, k);

    return 0;
}
`;
    }

    throw new Error(`Unsupported language: ${language}`);
};

module.exports = generateCode;
