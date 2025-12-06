import Image from 'next/image';
import React from 'react';

const SolutionCard = ({name, description, icon}) => {
    return (
        <div>
            <h3>{name}</h3>
            <p>{description}</p>
            <Image src={icon} alt='Icon' height={100} width={100} />
        </div>
    );
};

export default SolutionCard;