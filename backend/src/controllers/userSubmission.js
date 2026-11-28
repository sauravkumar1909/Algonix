
const Problem = require("../models/problem");
const Submission = require("../models/submission");
const User = require("../models/user");
const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtility");
const generateCode = require("../utils/codeWrapper");

const submitCode = async (req, res) => {

    try {

        const userId = req.result._id;
        const problemId = req.params.id;

        let { code, language } = req.body;

        if (!userId || !code || !problemId || !language) {
            return res.status(400).send("Some field missing");
        }

        if (language === "cpp") {
            language = "c++";
        }

        console.log("SUBMIT LANGUAGE:", language);

        // Get problem
        const problem = await Problem.findById(problemId);

        if (!problem) {
            return res.status(404).send("Problem not found");
        }

        // Create submission record
        const submittedResult = await Submission.create({
            userId,
            problemId,
            code,
            language,
            status: "pending",
            testCasesTotal: problem.hiddenTestCases.length
        });

        // Get Judge0 language ID
        const languageId = getLanguageById(language);

        if (!languageId) {
            return res.status(400).json({
                error: `Unsupported language: ${language}`
            });
        }

        // Submit hidden test cases
    const submissions = problem.hiddenTestCases.map((testcase) => {

    const finalCode = generateCode(
        code,
        language,
        testcase.input
    );

    return {
        source_code: finalCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output
    };
});

        const submitResult = await submitBatch(submissions);

        if (!submitResult || !Array.isArray(submitResult)) {
            return res.status(500).json({
                error: "Judge0 submission failed"
            });
        }

        const resultToken = submitResult.map(
            (value) => value.token
        );

        const testResult = await submitToken(resultToken);

        console.log(
            "SUBMIT TEST RESULT:",
            JSON.stringify(testResult, null, 2)
        );

        // Result calculation
        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;

        let status = "accepted";
        let errorMessage = null;

        for (const test of testResult) {

            if (test.status_id === 3) {

                // Accepted
                testCasesPassed++;

                if (test.time) {
                    runtime += parseFloat(test.time);
                }

                if (test.memory) {
                    memory = Math.max(memory, test.memory);
                }

            } else {

                // Submission failed
                status = "wrong";

                errorMessage =
                    test.stderr ||
                    test.compile_output ||
                    test.message ||
                    test.status?.description ||
                    "Wrong Answer";

                // Stop checking further if one test failed
                break;
            }
        }

        // Update submission
        submittedResult.status = status;
        submittedResult.testCasesPassed = testCasesPassed;
        submittedResult.errorMessage = errorMessage;
        submittedResult.runtime = runtime;
        submittedResult.memory = memory;

        await submittedResult.save();

        // ONLY mark problem solved if ALL tests passed
        if (status === "accepted") {

    if (!req.result.problemSolved) {
        req.result.problemSolved = [];
    }

    if (!req.result.problemSolved.includes(problemId)) {
        req.result.problemSolved.push(problemId);
        await req.result.save();
    }
}

        const accepted = status === "accepted";

        return res.status(201).json({

            accepted,

            totalTestCases: submittedResult.testCasesTotal,

            passedTestCases: testCasesPassed,

            runtime,

            memory,

            error: accepted ? null : errorMessage,

            status

        });

    } catch (err) {

        console.error("SUBMIT CODE ERROR:", err);

        return res.status(500).json({
            error: err.message
        });
    }
};


const runCode = async(req,res)=>{
    
     // 
     try{
      const userId = req.result._id;
      const problemId = req.params.id;

      let {code,language} = req.body;

     if(!userId||!code||!problemId||!language)
       return res.status(400).send("Some field missing");

   //    Fetch the problem from database
      const problem =  await Problem.findById(problemId);
      if (!problem) return res.status(404).json({ error: 'Problem not found.' });
      if (!problem.visibleTestCases?.length) return res.status(400).json({ error: 'This problem has no example test cases.' });
   //    testcases(Hidden)
      if(language==='cpp')
        language='c++'

   //    Judge0 code ko submit karna hai

   const languageId = getLanguageById(language);
   if (!languageId) return res.status(400).json({ error: 'Unsupported language.' });

   const submissions = problem.visibleTestCases.map((testcase) => {

    const finalCode = generateCode(
        code,
        language,
        testcase.input
    );

    return {
        source_code: finalCode,
        language_id: languageId,
        stdin: testcase.input,
        expected_output: testcase.output
    };
});

   const submitResult = await submitBatch(submissions);
   
   const resultToken = submitResult.map((value)=> value.token);

   const testResult = await submitToken(resultToken);

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = true;
    let errorMessage = null;

    for(const test of testResult){
        if(test.status_id==3){
           testCasesPassed++;
           runtime = runtime+parseFloat(test.time)
           memory = Math.max(memory,test.memory);
        }else{
          if(test.status_id==4){
            status = false
            errorMessage = test.stderr
          }
          else{
            status = false
            errorMessage = test.stderr
          }
        }
    }

   
  
   res.status(201).json({
    success:status,
    testCases: testResult.map((test, index) => ({ ...test, stdin: problem.visibleTestCases[index].input })),
    runtime,
    memory
   });
      
   }
   catch(err){
     const status = [502, 503, 504].includes(err.status) ? err.status : 500;
     res.status(status).json({ error: status === 500 ? 'The server could not run this problem.' : err.message });
   }
}


module.exports = {submitCode,runCode};



//     language_id: 54,
//     stdin: '2 3',
//     expected_output: '5',
//     stdout: '5',
//     status_id: 3,
//     created_at: '2025-05-12T16:47:37.239Z',
//     finished_at: '2025-05-12T16:47:37.695Z',
//     time: '0.002',
//     memory: 904,
//     stderr: null,
//     token: '611405fa-4f31-44a6-99c8-6f407bc14e73',


// User.findByIdUpdate({
// })

//const user =  User.findById(id)
// user.firstName = "Mohit";
// await user.save();
