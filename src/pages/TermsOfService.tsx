import { SEO } from '../components/SEO';

export function TermsOfService() {
  return (
    <>
      <SEO 
        title="Terms of Service"
        description="Terms of Service for AI Tool Insider"
      />
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
        <div className="prose prose-blue max-w-none text-slate-600">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Terms</h2>
          <p>
            By accessing this Website, you are agreeing to be bound by these Website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials on AI Tool Insider's Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>modify or copy the materials;</li>
            <li>use the materials for any commercial purpose or for any public display;</li>
            <li>attempt to reverse engineer any software contained on AI Tool Insider's Website;</li>
            <li>remove any copyright or other proprietary notations from the materials; or</li>
            <li>transferring the materials to another person or "mirror" the materials on any other server.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Disclaimer</h2>
          <p>
            All the materials on AI Tool Insider's Website are provided "as is". AI Tool Insider makes no warranties, may it be expressed or implied, therefore negates all other warranties. Furthermore, AI Tool Insider does not make any representations concerning the accuracy or reliability of the use of the materials on its Website or otherwise relating to such materials or any sites linked to this Website.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Limitations</h2>
          <p>
            AI Tool Insider or its suppliers will not be hold accountable for any damages that will arise with the use or inability to use the materials on AI Tool Insider's Website, even if AI Tool Insider or an authorize representative of this Website has been notified, orally or written, of the possibility of such damage.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Revisions and Errata</h2>
          <p>
            The materials appearing on AI Tool Insider's Website may include technical, typographical, or photographic errors. AI Tool Insider will not promise that any of the materials in this Website are accurate, complete, or current. AI Tool Insider may change the materials contained on its Website at any time without notice. AI Tool Insider does not make any commitment to update the materials.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Links</h2>
          <p>
            AI Tool Insider has not reviewed all of the sites linked to its Website and is not responsible for the contents of any such linked site. The presence of any link does not imply endorsement by AI Tool Insider of the site. The use of any linked website is at the user's own risk.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">7. Site Terms of Use Modifications</h2>
          <p>
            AI Tool Insider may revise these Terms of Use for its Website at any time without prior notice. By using this Website, you are agreeing to be bound by the current version of these Terms and Conditions of Use.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">8. Governing Law</h2>
          <p>
            Any claim related to AI Tool Insider's Website shall be governed by the laws of our location without regards to its conflict of law provisions.
          </p>
        </div>
      </div>
    </>
  );
}
