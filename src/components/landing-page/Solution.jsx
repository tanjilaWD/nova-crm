import React from 'react';
import solutionData from './../../data/solutation';
import SolutionCard from './SolutionCard';

const Solution = () => {
    return (
        <section className='max-w-7xl max-auto py-10'>
           <p className='text-center uppercase '>THE SOLUTION</p> 
           <h3 className='text-center text-2xl font-semibold'>NovaCRM makes customer interactions easy</h3>
           <div>
           { solutionData.map((item) =>(
                <SolutionCard 
                key={item.id}
                name = {item.name}
                description={item.description}
                icon = {item.icon}
                />
            ))}
           </div>
        </section>
    );
};

export default Solution;