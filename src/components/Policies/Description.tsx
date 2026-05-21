import {Link} from "react-scroll";
import {useEffect, useState} from "react";


const Description = () => {
    const [isActiveFirst, setIsActiveFirst] = useState<boolean>(false)
    const [isActiveSecond, setIsActiveSecond] = useState<boolean>(false)
    const [isActiveThird, setIsActiveThird] = useState<boolean>(false)
    const [isActiveFourth, setIsActiveFourth] = useState<boolean>(false)
    const handleLinkFirst = () => {
        if (window.scrollY >= 500 && window.scrollY < 900) {
            setIsActiveFirst(true);
            setIsActiveSecond(false)
            setIsActiveThird(false)
            setIsActiveFourth(false)
        } else if (window.scrollY >= 900 && window.scrollY < 1200) {
            setIsActiveFirst(false);
            setIsActiveSecond(true)
            setIsActiveThird(false)
            setIsActiveFourth(false)
        } else if (window.scrollY >= 1200 && window.scrollY < 2400) {
            setIsActiveFirst(false);
            setIsActiveSecond(false)
            setIsActiveThird(true)
            setIsActiveFourth(false)
        } else if (window.scrollY >= 2600 && window.scrollY < 4900) {
            setIsActiveFirst(false);
            setIsActiveSecond(false)
            setIsActiveThird(false)
            setIsActiveFourth(true)
        }
    }
    useEffect(() => {
        window.addEventListener("scroll", handleLinkFirst);
        return () => {
            window.removeEventListener("scroll", handleLinkFirst);
        };
    }, []);
    return (
        <div className="w-full flex-col mb:flex-row justify-start items-end mb:items-start gap-8 inline-flex">
            <div className="hidden mb:sticky mb:top-[100px] md:flex h-auto flex-col mb:w-1/2 px-8 gap-8">
                <div className="w-[576px] text-stone-900 text-2xl font-bold leading-[38.40px]">All
                    policies
                </div>
                <div className="border border-stone950"/>
                <div className="flex flex-row gap-[23px] flex-wrap">
                    <Link to={'first'} offset={-100} smooth={true}
                        className={isActiveFirst ? "police-button-dt-active" : "police-button-dt"}>
                        <div
                            className="w-[236px] cursor-pointer text-center text-xl font-bold  leading-normal">Privacy
                            Policies
                        </div>
                    </Link>
                    <Link to={'second'} offset={-190} smooth={true}
                          className={isActiveSecond ? "police-button-dt-active" : "police-button-dt"}>
                        <div
                            className="w-[236px] text-center  text-xl font-bold  leading-normal">Disclosure
                            of risks
                        </div>
                    </Link>
                    <Link to={'third'} offset={-190} smooth={true}
                          className={isActiveThird ? "police-button-dt-active" : "police-button-dt"}>
                        <div
                            className="w-[236px] text-center whitespace-nowrap text-xl font-bold  leading-normal">Commissions
                            and fees
                        </div>
                    </Link>
                    <Link to={'fourth'} offset={-190} smooth={true}
                          className={isActiveFourth ? "police-button-dt-active" : "police-button-dt"}>
                        <div
                            className="w-[236px] text-center whitespace-nowrap text-xl font-bold  leading-normal">Terms of use
                        </div>
                    </Link>
                </div>
            </div>
            <div className="mb:w-1/2 mb:flex mb:flex-col mb:gap-8 flex flex-col gap-8">
                <div id={"first"}
                    className=" self-stretch p-8 bg-white rounded-[40px] flex-col justify-start items-start gap-8 flex">
                    <div className="self-stretch text-stone-900 text-[32px] font-bold font-['Epilogue']">Legal basis
                    </div>
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">We
                        need to collect certain types of information for compliance with legal requirements relating to
                        ouranti-fraud/anti-money laundering (AML) and know your customer (KYC) obligations under the
                        applicable legal acts on protection of personal data. If this information is not provided we
                        cannot
                        agree to provide a service to you. Your personal information may also be processed if it is
                        necessary on reasonable request by a law enforcement or regulatory authority, body or agency or
                        in
                        the defence of legal claims. We will not delete personal information if relevant to an
                        investigation
                        or a dispute. It will continue to be stored until those issues are fully resolved.
                    </div>
                </div>
                <div id={"second"}
                    className="self-stretch p-8 bg-white rounded-[40px] flex-col justify-start items-start gap-8 flex">
                    <div className="self-stretch text-stone-900 text-[32px] font-bold font-['Epilogue']">Data
                        collocation
                        and storage
                    </div>
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">This
                        Privacy Policy describes how we use your personal information when you use our website(s) or
                        your
                        business supplies services or products to us or we provide services to your business. We will
                        collect, store and use your personal information to allow access to this website, register our
                        customers, and provide our services and for the purposes set out in more detail below.
                    </div>
                </div>
                <div id={"third"}
                    className="self-stretch p-8 bg-white rounded-[40px] flex-col justify-start items-start gap-8 flex">
                    <div className="self-stretch text-stone-900 text-[32px] font-bold font-['Epilogue']">What
                        information we
                        collect
                    </div>
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed"> Basic
                        Personal Data: name, surname, job title etc.<br/>• Identification information and other
                        background
                        verification data: (your or your representative’s, ultimate beneficiary owners) – name, surname,
                        personal identity code, date of birth, address, nationality, gender, passport or ID card copy,
                        evidence of beneficial ownership or the source of funds, number of shares held, voting rights or
                        share capital part, title.<br/>• Transaction data: beneficiary details, date, time, amount and
                        currency which was used, name/IP address of sender and receiver, accounts, amount of
                        transactions,
                        income, location, etc.<br/>• Information related to legal requirements: data resulting from
                        enquiries made by the authorities, data that enables us to perform anti-money laundering
                        requirements and ensure the compliance with international sanctions, including the purpose of
                        the
                        business relationship and whether you are a politically exposed person and other data that is
                        required to be processed by us in order to comply with the legal obligation to “know your
                        client”.<br/>• Contact Data: registered/actual place of residence, phone number, e–mail address
                        etc.
                        Purposes and legal basis for Personal Data processing We collect personal data for the purposes
                        listed below:<br/>• Conclusion of the contract or for performance of measures at your request
                        prior
                        to the conclusion of the contract (to identify and verify the clients). We may process your
                        Basic
                        Personal Data, Identification and other background verification Data, Contact Information and
                        other
                        Personal Data (in order to identify the possibility of providing services). Legal basis:
                        concluding
                        a contract with you, to fulfilling our legitimate interests and/or fulfilling the legal
                        obligations
                        applicable to us.<br/>• Fulfilment of a contract concluded with you. For this purpose, we may
                        process your Basic Personal Data, Identification and other background verification Data,
                        Transaction
                        Data, Information which is related to legal requirements, Contact Information and other Personal
                        Data provided to us by or on behalf of you or generated by us in the course of providing
                        services.
                        Legal basis: performance of a contract signed with you, fulfilling our or third parties’
                        legitimate
                        interests and/or compliance with legal obligations applicable to us.<br/>• Compliance with legal
                        obligations. For this purpose, we may process your Basic Personal Data, Identification and other
                        background verification Data, Transaction Data, Information which is related to legal
                        requirements,
                        Contact Information and other Personal Data provided to us by or on behalf of you or generated
                        by us
                        in the course of providing services. Legal basis: fulfilling our or third parties’ legitimate
                        interests and/or compliance with legal obligations applicable to us.<br/>• To provide an answer
                        when
                        you contact us through our website or other communication measures For this purpose, we may
                        process
                        your Basic Personal Data, Contact Information and other Personal Data provided to us by or on
                        behalf
                        of you. Legal basis: your consent, fulfilling our or third parties’ legitimate interests. Under
                        Legitimate Interest we mean the interest of ours as a business in conducting and managing our
                        services to enable us to provide to you and offer the most secure experience. Under Legal
                        Obligation
                        we mean processing your Personal Data where it is necessary for compliance with a legal or
                        regulatory obligation that we are subject to.
                    </div>
                </div>
                <div id={"fourth"}
                    className="self-stretch p-8 bg-white rounded-[40px] flex-col justify-start items-start gap-8 flex">
                    <div className="self-stretch text-stone-900 text-[32px] font-bold ">Data collocation
                        and storage
                    </div>
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">This
                        Privacy Policy describes how we use your personal information when you use our website(s) or
                        your
                        business supplies services or products to us or we provide services to your business. We will
                        collect, store and use your personal information to allow access to this website, register our
                        customers, and provide our services and for the purposes set out in more detail below.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Description;