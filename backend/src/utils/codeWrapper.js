const generateCode = (code, language, input) => {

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