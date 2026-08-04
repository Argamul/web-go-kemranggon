export default function Button({

    children,

    variant="primary",

}){

    const styles={

        primary:
        "bg-[#028736] text-white hover:bg-[#026C2B]",

        secondary:
        "bg-[#084198] text-white hover:bg-[#06306F]",

        outline:
        "border border-[#028736] text-[#028736] hover:bg-[#028736] hover:text-white",

    };

    return(

        <button
            className={`
            px-7
            py-4
            rounded-full
            font-semibold

            transition-all

            duration-300

            hover:scale-105

            ${styles[variant]}
            `}
        >

            {children}

        </button>

    );

}