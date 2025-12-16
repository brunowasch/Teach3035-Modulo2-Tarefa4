import React, { Dispatch, SetStateAction, createContext } from 'react';

type Context = {
    task: string;
    setTask: Dispatch<SetStateAction<string>>;
}

const TaskContext = createContext<Context>({} as Context);

export default TaskContext;