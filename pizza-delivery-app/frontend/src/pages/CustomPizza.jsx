import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function CustomPizzaWizard(){
    const [step, setStep] = useState(1);
    const [inventory, setInventory] = useState({base: [], sauce: [], cheese: [], veggie: [],});
    const [selections, setSelections] = useState({base: '', sauce: '', cheese: '', veggie: []});

    useEffect(() => {
        api.get('/inventory').then(res => setInventory(res.data));
    }, []);

    const handleNext = () => setStep(prev => + 1);

    return (
        <div classname="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            {/* Progress Bar */}
            <div classname="flex mb-8 space-x-2">
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-orange-500' : 'bg-gray-200'}`} />
                ))}
            </div>

            {step === 1 && (
                <SelectionStep
                    title="Choose your base"
                options={inventory.base}
                type="radio"
                value={selections.base}
                onChange={value => setSelections({...selections, base: value})}
                onNext={handleNext}
                />
            )}
            {/*... repeat for step 2 (sauce), step 3 (cheese), step 4 (veggies - use checkboxes) */}

            {step === 5 && (
                <CheckoutStep selections={selections} />
            )}
        </div>
    );
}
