'use client';
import axios from "axios";
import { use, useEffect, useState } from "react";
import { runtimes, boilerplate } from "@/../config/config";

const getTestCase = () => {
    const testCase = [
        {
            input: "1 2",
            output: "3"
        }
        ,
        // {
        //     input: "3 4",
        //     output: "7"
        // },

    ]
    return testCase;
};

const getProblem = () => {
    return `Hay viet ham nhan vao 2 so va in ra tong cua chung`;
};

const War = () => {
    const problem = getProblem();
    const tc = getTestCase();
    const [language, setLanguage] = useState('python');
    const [code, setCode] = useState(boilerplate[language]);

    useEffect(() => {
        setCode(boilerplate[language]);
    }, [language]);

    const exe = async (input: string) => {
        const runtime = runtimes.filter(it => {
            return it.language === language;
        });

        const dataToSend = {
            "language": runtime[0].language,
            "version": runtime[0].version,
            "files": [
                {
                    "content": code
                }],
            "stdin": input
        }
        const jsonString = JSON.stringify(dataToSend);
        console.log(jsonString);

        const result = await axios.post(' https://emkc.org/api/v2/piston/execute', jsonString, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return result.data;
    };



    const handleRun = async () => {

        printTestCaseResult();

    };

    const printTestCaseResult = () => {

        tc.map(async (it, index) => {

            const output = await exe(String(it.input));
            return (
                <div key={index} >
                    <span> test case {index + 1}:</span>
                    <span>Your output: </span>
                    <span>Expected output: {it.output}</span>
                    {it.output === output ? <span color="green"> "pass"  </span> : <span color="red"> "fail"  </span>
                    }
                </div >
            )

        }
        );

    };





    return (
        <>
            <span>Day la phan mo ta bai toan:
                {problem}
            </span>
            <span> test case: </span>

            <div className="editor-container">
                <div className="controls">
                    <label htmlFor="language-select"> Ngon ngu</label>
                    <select className="language-select" id="language-select" onChange={(e) => setLanguage(e.target.value)} value={language}>
                        {runtimes.map(it => {
                            return <option value={it.language}>{it.language} {it.version}</option>
                        })}
                    </select>
                    <button id="run-btn" onClick={handleRun}>Run</button>

                </div>
                <hr />
                <textarea id="code-textarea" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Your code here..." ></textarea>
            </div >
        </>
    )
};

export default War;