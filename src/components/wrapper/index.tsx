import React from 'react';
interface childrenProps {
    children: React.ReactNode
}
const Wrapper = ({children}: childrenProps) => {
    return (
        <div className="min-h-screen flex mx-auto flex-col items-center  max-w-[1920px]">
            {children}
        </div>
    );
};

export default Wrapper;