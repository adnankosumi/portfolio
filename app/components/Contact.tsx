export default function Contact() {
    return (
        <section id="contact" className="px-8 py-16">
            <h2 className="text-3xl font-bold">
                Contact
            </h2>

            <p className="mt-4 max-w-2xl text-gray-600">
                Nese deshironi te bashkepunojme ose keni ndonje pyetje,
                mund te me kontaktoni.
            </p>

            <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg">
                    📧 Email:
                    <span className="ml-2 text-gray-600">
                        adnankosumi01@gmail.com
                    </span>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg">
                    📱 Phone:
                    <span className="ml-2 text-gray-600">
                        +383 45 116 785
                    </span>
                </div>
            </div>
        </section>
    );
}