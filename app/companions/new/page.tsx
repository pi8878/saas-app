// import CompanionForm from '../CompanionForm'
// import { auth } from '@clerk/nextjs/server'
// import { redirect } from 'next/navigation';

// const NewCompanion = async () => {
//   const {userId} = await auth();
//   if(!userId) {redirect('/sign-in');}

//   // if(!userId) redirect(`/sign-in?redirect_url=/companions/new`)



//   return (
//     <main className="min-lg:w-1/3 min-md:w-2/3 items-center justify-center">
//       <article className="w-full gap-4 flex flex-col">
//         <h1>Companion Builder</h1>

//         <CompanionForm />
//       </article>
//     </main>
//   )
// }

// export default NewCompanion


// 'use client';

// import { useUser } from '@clerk/nextjs';
// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import CompanionForm from '../CompanionForm';
// import { newCompanionPermissions } from '@/lib/actions/companion.actions';
// import Image from 'next/image';
// import Link from 'next/link';

// export default function NewCompanionPage() {
//   const { user, isLoaded, isSignedIn } = useUser();
//   const router = useRouter();

//   useEffect(() => {
//     if (isLoaded && !isSignedIn) {
//       router.push('/sign-in?redirect_url=/companions/new');
//     }
//   }, [isLoaded, isSignedIn, router]);

//   if (!isLoaded || !isSignedIn) return null; // or loading spinner

//   const canCreateCompanion = newCompanionPermissions()

//   return (
//     <main className="min-lg:w-1/3 min-md:w-2/3 items-center justify-center">
//       {canCreateCompanion ? (
//         <article className="w-full gap-4 flex flex-col">
//           <h1>Companion Builder</h1>
//           <CompanionForm />
//         </article>
//         ) : ( 
//           <article className = "companion-limit">
//             <Image src="images/limit.svg" alt="Companion limit reached" width={360} height={230}/>

//             <div className="cta-badge">
//               Upgrade your plan
//             </div>
            
//             <h1>You’ve Reached Your Limit</h1>
//             <p>You’ve reached your companion limit. Upgrade to create more companions and premium features.</p>
//             <Link href="/subscription" className="btn-primary w-full justify-center" >
//                 Upgrade My Plan
//             </Link>
//           </article>
//         )}
//     </main>
//   );
// }

// import CompanionForm from "@/components/CompanionForm";
import {auth} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import {newCompanionPermissions} from "@/lib/actions/companion.actions";
import Image from "next/image";
import Link from "next/link";
import CompanionForm from "../CompanionForm";

const NewCompanion = async () => {
    const { userId } = await auth();
    if(!userId) redirect('/sign-in');

    const canCreateCompanion = await newCompanionPermissions();

    return (
        <main className="min-lg:w-1/3 min-md:w-2/3 items-center justify-center">
            {canCreateCompanion ? (
                <article className="w-full gap-4 flex flex-col">
                    <h1>Companion Builder</h1>

                    <CompanionForm />
                </article>
                ) : (
                    <article className="companion-limit">
                        <Image src="/images/limit.svg" alt="Companion limit reached" width={360} height={230} />
                        <div className="cta-badge">
                            Upgrade your plan
                        </div>
                        <h1>You’ve Reached Your Limit</h1>
                        <p>You’ve reached your companion limit. Upgrade to create more companions and premium features.</p>
                        <Link href="/subscription" className="btn-primary w-full justify-center" >
                            Upgrade My Plan
                        </Link>
                    </article>
                )}
        </main>
    )
}

export default NewCompanion