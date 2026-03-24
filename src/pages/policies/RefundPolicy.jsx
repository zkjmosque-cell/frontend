export default function RefundPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
            <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>

            <p className="mb-4">
                Thank you for supporting our mosque through contributions and payments.
                We aim to ensure transparency and fairness in all transactions.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">General Policy</h2>
            <p className="mb-4">
                All payments made through this platform are considered voluntary
                contributions or service-related payments. Therefore, payments are
                generally non-refundable.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">
                Refund Eligibility
            </h2>
            <ul className="list-disc ml-6 mb-4">
                <li>Duplicate payment made accidentally</li>
                <li>Incorrect amount charged due to system error</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">
                Refund Request Process
            </h2>
            <p className="mb-4">
                Refund requests must be submitted within <strong>3 days</strong> of the
                transaction. Please include relevant payment details when contacting us.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">
                Processing Time
            </h2>
            <p className="mb-4">
                Approved refunds will be processed to the original payment method within
                5–10 working days, depending on your payment provider.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">
                Non-Refundable Cases
            </h2>
            <ul className="list-disc ml-6 mb-4">
                <li>Voluntary donations</li>
                <li>Correct payments made without error</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">Contact</h2>
            <p>
                For refund inquiries, contact:{" "}
                <strong>info@mjmk.lk</strong>
            </p>
        </div>
    );
}