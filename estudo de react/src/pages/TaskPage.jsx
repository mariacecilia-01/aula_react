import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";

function TaskPage(){
    const navigate = useNavigate()
    const [SearchParams] = useSearchParams()
    const title = SearchParams.get("title")
    const description = SearchParams.get("description")

    function onBackClick(){
        navigate(-1)
    }

    return <div className="h-screen w-screen bg-slate-500 p-6">
        <div className="w-[500] space-y-4">
            <div className="flex justify-center relative">
                <button 
                onClick={onBackClick}
                className="absolute left-0 top-0 bottom-0 mb-6 text-white">
                    <ChevronLeftIcon />
                </button>

                <h1 className="text-3xl text-slate-100 font-bold text-center">
                Detalhes da tarefa
                </h1>
            </div>


            <div className="bg-slate-400 p-4 rounded-md">
                <h2 className="text-xl text-white font-bold">{title}</h2>
                <p className="text-white">{description}</p>
            </div>
        </div>
    </div>;
}

export default TaskPage;