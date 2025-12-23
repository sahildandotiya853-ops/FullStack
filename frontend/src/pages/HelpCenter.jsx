import React from "react";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const HelpCenter = () => {
    const [issu, setIssu] = useState({})
    const navigate = useNavigate()

    const handleChange = (e) => {
        setIssu({ ...issu, [e.target.name]: e.target.value })
    }
    
    const heldelhelp = async (e)=>{
        e.preventDefault();
        console.log(issu);
        const question = issu
        console.log(question);
        
        if(!question) return toast.warning("Empty massage")

        try{
            const res = await fetch("http://localhost:8000/helpcenter", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify(issu)
            });
            const result = await res.json();
            console.log(result);
            
            if (!result.success) return toast.error(result.message);
            toast.success("Happy Shopping")
            setInterval(()=>{
                navigate("/home");
            },1000)


        }catch (err) {
            console.log(err);
            toast.error("Something went wrong");
        }
        

    }


    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg border border-slate-200">

                {/* Title */}
                <h2 className="mb-6 text-center text-2xl font-semibold text-slate-800">
                    Submit Your Issue
                </h2>

                {/* Input */}
                <div className="mb-4">
                    <label
                        htmlFor="text"
                        className="mb-2 block text-sm font-medium text-slate-600"
                    >
                        Describe your issue
                    </label>
                    <input
                        onChange={handleChange}
                        type="text"
                        id="text"
                        name="question"
                        placeholder="Enter your issue"
                        required
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                </div>

                {/* Button */}
                <button
                    onClick={heldelhelp}
                    type="submit"
                    className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                    Submit
                </button>

                {/* Info */}
                <p className="mt-4 text-center text-xs text-slate-500">
                    Our support team will resolve your issue within 24 hours.
                </p>
            </div>
        </div>

    )
}

export default HelpCenter