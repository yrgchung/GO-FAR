/* Module additions drawn from the board-review question bank (p1-p500, d1-d500) and its explanations.
   AI-drafted: faculty must review every statement before residents rely on it. */
(function () {
  const C = id => window.COURSES.find(c => c.id === id), M = (cid, mid) => C(cid).modules.find(m => m.id === mid);
  const ul = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const pearl = t => '<div class="pearl"><span>💎 Pearl</span>' + t + '</div>';
  const sec = (h, a) => '<h3>' + h + '</h3>' + ul(a);
  const HY = 'From the question bank';

  /* ---------- extra key-point steps for existing modules (inserted before each module's quiz) ---------- */
  /* The key-point lists were dropped. Only the pearls are kept, appended to the module's own reading. */
  const add = (cid, mid, html) => { const p = (html.match(/<div class="pearl">[\s\S]*?<\/div>/g) || []).join(''); if (!p) return; const r = M(cid, mid).steps.filter(s => s.type === 'read'); if (r.length) r[r.length - 1].html += p; };

  add('eyelid', 'lid',
    sec('Muscles and nerves', [
      '<b>Levator palpebrae superioris</b> is the main upper lid elevator (CN III, superior division; about 15 mm of excursion). Frontalis lifts the brow. Orbicularis closes the lid (CN VII).',
      '<b>Müller muscle</b> is smooth muscle with postganglionic sympathetic supply and adds about 2 mm. Loss (Horner) gives mild ptosis with preserved levator function; a third nerve palsy gives marked ptosis with motility deficits.',
      'The <b>corneal reflex</b> has a V1 afferent limb and a facial nerve (VII) efferent limb. A right afferent lesion abolishes the blink in both eyes when the right cornea is touched.'])
    + sec('Landmarks and measurements', [
      '<b>MRD1</b> is the distance from the corneal light reflex to the upper lid margin in primary gaze (normal about 4–5 mm; 2 mm or less is often used to document functionally significant ptosis).',
      '<b>Levator function</b> is upper lid excursion from downgaze to upgaze <b>with the brow immobilised</b>, so frontalis cannot contribute.',
      'The <b>gray line</b> marks the muscle of Riolan and divides anterior from posterior lamella. The <b>tarsus</b> holds the meibomian glands, whose lipid limits tear evaporation. The upper tarsus is about 8–12 mm tall, the lower only about 4 mm.',
      'The lateral canthus sits about 2 mm higher than the medial canthus.'])
    + sec('Fat, ligaments and canthal tendons', [
      '<b>Whitnall ligament</b> is the transverse fascial support near the levator muscle–aponeurosis junction. Do not confuse it with Lockwood ligament (inferior suspensory ligament of the globe) or the annulus of Zinn (rectus origin).',
      'The <b>medial upper lid fat pad</b> is paler. The <b>inferior oblique</b> runs between the medial and central lower lid pads, so injury causes vertical or torsional diplopia.',
      'The <b>lacrimal gland</b> is firm, pink and lobulated in the superolateral fossa. Excising it as if it were fat can worsen aqueous deficiency.',
      'The peripheral upper lid arterial arcade lies near the superior tarsal border between the retractor layers and can bleed during posterior ptosis surgery.',
      'The lateral tendon fixes posteriorly at the lateral orbital tubercle; fixing too far anterior pulls the margin off the globe. The medial tendon\'s posterior limb draws the medial lids back toward the globe.',
      'The lower lid retractors are continuous with the inferior rectus fascia and split around the inferior oblique.'])
    + pearl('<b>Hering\'s law:</b> both levators get equal drive. Lifting the more ptotic lid can reveal ptosis in the other lid, which matters when deciding whether to repair one side or both.'));

  add('eyelid', 'eval',
    sec('What counts as ptosis', [
      'Ptosis is a <b>low upper lid margin in primary gaze after redundant skin is lifted</b>. Dermatochalasis and brow ptosis are separate problems, so support the brow and skin before judging the margin.',
      '<b>Involutional ptosis</b> (aponeurotic attenuation or dehiscence) typically has a <b>high lid crease with good levator excursion</b>.',
      '<b>Pseudoptosis</b> from hypotropia: the lid follows the globe. Check fixation and alignment, and check for diplopia with the lid elevated before repair.'])
    + sec('Neurogenic and myogenic causes', [
      '<b>Myasthenia</b> causes variable, fatigable weakness. Improvement after an ice-pack test supports it but is not definitive. A <b>negative acetylcholine receptor antibody does not exclude ocular myasthenia</b>; arrange further neuromuscular evaluation before elective surgery. Bulbar or respiratory symptoms need emergency evaluation.',
      '<b>Horner syndrome:</b> mild ptosis, miosis with dilation lag, anisocoria greater in dim light, sometimes lower lid elevation (reverse ptosis). An <b>acute painful Horner</b> raises concern for carotid dissection and needs prompt vascular evaluation. Unexplained Horner in a child needs a work-up that includes neuroblastoma.',
      '<b>Third nerve palsy:</b> ptosis with ophthalmoplegia and a dilated pupil is a potential aneurysm emergency. <b>Pupil sparing does not reliably exclude a compressive cause</b>, especially in an incomplete palsy. Urgent neurovascular evaluation, not elective lid repair.',
      '<b>CPEO</b> (mitochondrial) affects levator and extraocular muscles symmetrically. <b>Oculopharyngeal muscular dystrophy</b> adds pharyngeal weakness, so swallowing and exposure matter in surgical planning.'])
    + sec('Tests and pitfalls', [
      'The <b>phenylephrine test</b> stimulates Müller muscle and helps predict success of a posterior (Müller-conjunctival) repair.',
      'For the <b>Hering test</b>, manually lift the ptotic lid and watch the fellow lid margin. A drop means counsel about bilateral repair.',
      'Intra-operative lid height is affected by local anaesthetic, oedema and patient effort, so use judgement.'])
    + pearl('Exclude a neurologic emergency before planning an eyelid operation. Ptosis surgery is elective; a compressive third nerve palsy and carotid dissection are not.'));

  add('eyelid', 'surgery',
    sec('Matching the operation to the findings', [
      '<b>External levator advancement</b> suits preserved levator function and aponeurotic disease. It allows direct tarsal fixation, intra-operative contour adjustment and crease formation.',
      '<b>Müller-conjunctival resection</b> is an option for mild to moderate ptosis with good levator function, typically with a positive phenylephrine response.',
      '<b>Frontalis suspension (sling)</b> is for poor levator excursion (for example 2 mm) with a working frontalis. Silicone is adjustable and avoids a harvest but can recur, become infected or extrude; autologous fascia has limited donor supply.',
      '<b>Marcus Gunn jaw-winking:</b> advancing the levator alone can accentuate the wink. In selected severe cases, levator inactivation with frontalis suspension treats both the wink and the static ptosis.'])
    + sec('Protect the cornea', [
      'In <b>myogenic ptosis</b> with weak orbicularis or poor Bell phenomenon, aim for <b>conservative elevation</b> that clears the visual axis while preserving closure, or defer surgery.',
      'Postoperative <b>exposure</b> is sight-threatening: start intensive corneal protection and assess promptly for release or lid lowering.',
      'An uneven contour after advancement may need the aponeurotic fixation redistributed and the regional suture tension adjusted.',
      'Check <b>alignment and diplopia with the lid elevated</b> before repair: a ptotic lid can suppress binocular diplopia.']));

  add('eyelid', 'ee',
    sec('Mechanisms', [
      '<b>Involutional entropion:</b> horizontal laxity + lower retractor attenuation or disinsertion + preseptal orbicularis override. <b>Cicatricial entropion</b> is posterior lamellar shortening (conjunctival or tarsal scarring).',
      '<b>Cicatricial ectropion</b> is a vertical shortage of anterior lamella with a tethering scar. <b>Paralytic ectropion</b> follows loss of orbicularis tone. An everted punctum loses contact with the tear lake and causes epiphora.',
      '<b>Trichiasis</b> is misdirected normal lashes; <b>distichiasis</b> is an accessory row (lymphedema-distichiasis is linked to FOXC2). <b>Epiblepharon</b> is a skin fold redirecting lashes with a normal margin position.'])
    + sec('Assessment', [
      'The <b>snap test</b> shows laxity: a lax lid fails to return promptly without a blink. The <b>distraction test</b> measures how far the lid can be pulled from the globe.',
      'Reduced inferior lid excursion on downgaze suggests lower retractor dysfunction.'])
    + sec('Repair principles', [
      '<b>Lateral tarsal strip</b> restores horizontal tension. Involutional entropion usually needs <b>lateral tightening with retractor reinsertion</b>; everting sutures alone can recur when laxity is substantial.',
      '<b>Medial spindle</b> rotates the punctum back toward the tear lake when horizontal stability is adequate. If the punctum stays everted after lateral correction, assess the <b>medial tendon</b>; repair near the canaliculus risks drainage injury.',
      '<b>Cicatricial ectropion:</b> release the scar and replace the missing anterior lamella (full-thickness skin graft or flap). <b>Cicatricial entropion:</b> address posterior lamellar scarring and margin rotation, not just horizontal tension.',
      'With a <b>negative vector or descended midface</b>, skin alone will not fix it; add midface and canthal support.',
      'Active cicatrising disease (for example ocular mucous membrane pemphigoid) needs systemic control and corneal protection. A negative DIF does not exclude it.',
      'Failed repairs: identify the unresolved mechanism rather than repeating a limited repair.']));

  add('eyelid', 'bleph',
    sec('Assess before you cut', [
      'Brow descent can hide behind compensatory frontalis action. Reassess skin excess with the <b>brow at a neutral height</b>, otherwise you over-resect skin.',
      'Check ocular surface and completeness of closure. Pre-existing exposure risk should reduce the extent of surgery or defer it.',
      '<b>Lower lid risk factors:</b> lid laxity and a negative vector raise the risk of postoperative retraction and ectropion; add lateral canthal support when needed.'])
    + sec('Technique principles', [
      '<b>Transconjunctival</b> access treats lower lid fat while preserving the anterior lamella. <b>Conserve fat</b>: over-resection skeletonises the orbit. Redistributing fat can soften the tear trough.',
      'Preserve enough skin for complete closure; over-resection causes anterior lamellar shortage and lagophthalmos. Festoons come from malar soft tissue laxity and oedema, distinct from orbital fat.',
      'A prolapsed <b>lacrimal gland</b> should be preserved and repositioned; imaging or biopsy is only for atypical features.'])
    + sec('Complications to recognise', [
      '<b>Orbital compartment syndrome</b> after surgery (tense proptotic orbit, acute vision loss, RAPD) is a clinical diagnosis. Decompress immediately without waiting for CT, then reassess vision, pupils and tension.',
      '<b>Inferior oblique</b> injury during fat work causes vertical or torsional diplopia. Frontal or temporal branch injury weakens frontalis; supraorbital and supratrochlear nerves are sensory (V1).',
      '<b>Botulinum toxin</b> blocks presynaptic acetylcholine release. Diffusion to the levator can cause temporary ptosis.',
      '<b>Filler:</b> acute visual loss with skin blanching means stop injecting and activate emergency ophthalmic and stroke-capable assessment. No rescue treatment has reliably restored vision, so do not delay transfer.']));

  add('eyelid', 'tumour',
    sec('Recognise and diagnose', [
      '<b>Basal cell carcinoma</b> is the commonest periocular malignancy: pearly rolled borders, surface vessels, central ulceration. Morpheaform or infiltrative BCC extends beyond the visible tumour. Histology shows palisading basaloid islands. Chronic UV exposure is the main risk factor.',
      '<b>Sebaceous carcinoma</b> mimics chalazion or chronic unilateral blepharoconjunctivitis. A <b>recurrent lesion at the same site with madarosis in an older adult needs biopsy</b>; alert pathology to the differential. Adipophilin highlights lipid. It spreads in a <b>pagetoid</b> pattern, so examine the conjunctiva and take map biopsies. Regional nodes can be involved even with a normal palpation exam.',
      '<b>Squamous cell carcinoma:</b> keratinisation and intercellular bridges. Keratoacanthoma and well-differentiated SCC overlap, so take adequate-depth tissue. PD-1 blockade is an option for selected advanced cutaneous SCC.',
      '<b>Merkel cell carcinoma:</b> CK20 perinuclear dot-like staining; early nodal and distant spread, so stage with oncology.',
      '<b>Melanoma:</b> <b>Breslow thickness</b> drives prognosis; a full-depth narrow-margin diagnostic excision allows staging when feasible.',
      'Pain or numbness suggests <b>perineural spread</b> (for example along V1): image and plan with a multidisciplinary team.',
      'Sebaceous neoplasms can mark <b>Muir-Torre (Lynch) syndrome</b>, a mismatch-repair deficiency.'])
    + sec('Treatment', [
      '<b>Margin-controlled excision</b> (Mohs or staged) preserves tissue and finds subclinical spread. Hedgehog (smoothened) inhibitors can shrink selected locally advanced BCC. Topical mitomycin C may be used for selected intra-epithelial conjunctival sebaceous disease; it does not replace clearing invasive tumour.',
      'Define residual extent and get oncologic clearance <b>before</b> definitive reconstruction.'])
    + sec('Reconstruction principles', [
      '<b>Lamellae:</b> anterior = skin and orbicularis; posterior = tarsus and conjunctiva. A <b>graft</b> depends on the recipient bed; a <b>flap</b> carries its own blood supply. A haematoma beneath a graft threatens survival.',
      'Small defects: layered primary closure with precise margin alignment. Lateral cantholysis and a <b>Tenzel flap</b> help moderate defects.',
      '<b>Hughes</b> flap (upper lid tarsoconjunctiva for the lower posterior lamella) temporarily occludes the visual axis. <b>Cutler-Beard</b> is a staged lower-to-upper lid bridge flap. Avoid stacking two free avascular grafts; pair a vascularised flap with a free skin graft.',
      'When harvesting upper tarsus, <b>leave about 4 mm of marginal tarsus</b> to keep the donor lid stable. Hard palate mucoperiosteum gives support and a mucosal surface.',
      'A good upper lid reconstruction preserves a stable mobile margin, closure and a smooth posterior surface to protect the cornea.'])
    + sec('Eyelid trauma', [
      'Evaluate the <b>globe</b> and other urgent injuries first. Fat prolapse means the septum was violated and the levator may be injured.',
      'Align full-thickness margin lacerations carefully to avoid notching and trichiasis. Debride only clearly non-viable tissue because lids are highly vascular. Animal bites need antimicrobial, tetanus and rabies assessment.']));

  add('lacrimal', 'nldo',
    sec('Anatomy and localisation', [
      'Tears enter the <b>puncta</b>, then canaliculi, the common canaliculus, the sac and the nasolacrimal duct, which opens beneath the <b>inferior turbinate</b> (valve of Hasner) into the inferior meatus.',
      '<b>Irrigation:</b> reflux from the opposite punctum with no nasal passage points to obstruction at or beyond the common canaliculus. A <b>hard stop</b> on probing means the probe likely crossed the canaliculi to the sac wall (it does not prove distal duct patency); a <b>soft stop</b> suggests canalicular obstruction.',
      'Epiphora can occur with an <b>anatomically patent</b> system if the lacrimal pump or punctal apposition fails (for example orbicularis weakness or lid malposition).'])
    + sec('Disease and treatment', [
      '<b>Congenital NLDO</b> is a persistent distal membrane; many cases resolve spontaneously. <b>Acute dacryocystitis</b> presents with medial canthal swelling and often epiphora.',
      '<b>DCR</b> creates an ostium from the sac to the nose. <b>Conjunctivodacryocystorhinostomy with a Jones tube</b> bypasses a non-functional canalicular system and needs ongoing maintenance.',
      '<b>Canalicular laceration:</b> stent to keep the lumen patent while it heals. A stent that irritates the eye needs prompt corneal assessment and repositioning or revision.',
      'Medial canthal tendon injuries need stable bony and tendon fixation, with drainage repair as feasible.'])
    + pearl('<b>Bloody tears with a firm mass above the medial canthal tendon is not routine NLDO.</b> Image and evaluate for lacrimal sac neoplasm before DCR.'));

  add('orbit', 'orbit',
    sec('Bones, openings, nerves', [
      'Seven bones form the orbit (frontal, sphenoid, zygomatic, maxillary, palatine, lacrimal, ethmoid). The <b>lamina papyracea</b> separates the orbit from the ethmoid air cells, and the maxillary sinus lies beneath the floor.',
      '<b>Optic canal:</b> CN II and the ophthalmic artery. <b>Superior orbital fissure:</b> III, IV, VI and V1. V2 goes through the foramen rotundum, not the fissure. <b>Annulus of Zinn:</b> origin of the four rectus muscles; the nasociliary nerve passes inside it while frontal and lacrimal nerves are outside.',
      'The infraorbital nerve (V2) supplies the cheek, lower lid and upper lip.'])
    + sec('Localising a lesion', [
      'An extraconal mass usually pushes the globe <b>away</b> from its site. A new unilateral <b>RAPD</b> means optic nerve dysfunction even if acuity is near normal; check colour vision and fields.',
      '<b>Optic nerve dysfunction with ophthalmoplegia</b> means apex involvement. A superior orbital fissure syndrome spares the optic nerve. Small posterior lesions can cause severe optic neuropathy with little proptosis.',
      'Imaging: thin-section <b>CT</b> for bone, fractures and metallic foreign bodies (check MRI safety first). <b>Fat-suppressed contrast MRI</b> for nerve enhancement and extension to the skull base. Review a lesion in all three planes.',
      'Patterns: optic nerve sheath <b>meningioma</b> enhances around a relatively spared nerve; <b>glioma</b> expands the nerve; <b>lymphoma</b> moulds to orbital structures and restricts diffusion; cavernous venous malformation is circumscribed.']));

  add('orbit', 'trauma',
    sec('Fractures', [
      'Blowout fractures involve the <b>floor</b> and medial wall. Look for enophthalmos, diplopia and infraorbital numbness. Advise no nose blowing to limit orbital emphysema.',
      '<b>Trapdoor fracture in a child</b> can trap muscle despite minimal bruising. Severe restriction with nausea, vomiting or bradycardia (oculocardiac reflex) needs <b>urgent release</b>; the radiographic defect can look small.',
      '<b>Thin-section CT</b> with reconstructions defines the fracture; <b>forced duction</b> shows mechanical restriction (defer if globe integrity is uncertain).',
      'Many uncomplicated fractures can be observed with serial exams. Persistent functional diplopia or enophthalmos may need repair. Not all post-traumatic diplopia is mechanical: consider muscle injury and cranial nerve palsy.',
      '<b>Roof fractures</b> border the anterior cranial fossa; a growing fracture can contain an encephalocele with CSF communication.',
      'Implants should rest on a stable posterior ledge without encroaching on the apex; restore three-dimensional volume for combined defects. Retained <b>organic</b> foreign material usually needs removal; inert posterior material may be observed if extraction risk exceeds retention risk.'])
    + sec('Compartment syndrome and optic neuropathy', [
      'Tense proptosis, acute visual loss and a RAPD is a <b>clinical diagnosis</b>. Do lateral canthotomy and inferior cantholysis <b>without waiting for CT</b>, then re-examine.',
      'If it persists, confirm adequate tendon release (a skin incision alone is not enough) and escalate to operative decompression and source control of the bleeding or infection.',
      '<b>Indirect traumatic optic neuropathy:</b> there is no proven universal benefit from megadose steroids or optic canal decompression, and megadose steroids can be harmful in brain injury. Individualise with trauma and neuro-ophthalmic input.']));

  add('orbit', 'ted',
    sec('Recognition', [
      'TED usually accompanies <b>Graves disease</b> but can occur in euthyroid or hypothyroid patients. <b>Smoking</b> raises risk and severity. Upper lid retraction with lateral flare is common.',
      '<b>Restrictive myopathy:</b> an enlarged, fibrotic <b>inferior rectus</b> limits elevation and can produce hypotropia. Imaging shows fusiform muscle bellies with <b>relative tendon sparing</b>; tendon involvement or a discrete mass suggests another diagnosis.',
      '<b>Activity and severity are different.</b> Pain, redness and swelling indicate activity, but <b>dysthyroid optic neuropathy</b> can occur with minimal inflammation or proptosis. Check acuity, colour vision, pupils, fields and apical imaging.'])
    + sec('Management', [
      'Local surface care (drops, ointment) at every stage. Medical therapy is chosen by phenotype, contraindications, evidence and availability.',
      '<b>Teprotumumab</b> blocks the IGF-1 receptor; counsel and monitor for hearing impairment and hyperglycaemia, and consider inflammatory bowel disease and pregnancy.',
      '<b>Sight-threatening DON:</b> high-dose IV glucocorticoids with close monitoring; if vision is not restored or worsens, move promptly to <b>decompression</b>. Do not wait for the disease to become inactive.',
      'Severe corneal breakdown is also urgent and overrides usual elective staging.',
      '<b>Decompression</b> enlarges orbital space; the main risk is new or worse diplopia. Keeping the inferomedial <b>strut</b> can limit globe displacement.',
      '<b>Rehabilitative order:</b> decompression, then strabismus surgery, then eyelid surgery, once alignment is stable. Atypical features may mean another orbital disease coexists.']));

  /* ---------- new modules ---------- */
  const newMods = [
    ['eyelid', 'cong', 'Congenital and pediatric eyelid disorders', 'Core', 25, 'eyelid/cong', 'after:surgery', [
      { type: 'read', title: 'Recognise and classify', html:
        sec('Common conditions', [
          '<b>Epiblepharon:</b> a fold of anterior lamella redirects lashes although the lid margin position is normal. <b>Congenital entropion</b> needs structural margin correction, so tell them apart.',
          '<b>Congenital levator dysgenesis</b> gives weak elevation with lid lag in downgaze. <b>Eyelid coloboma</b> is a congenital notch that can expose the cornea. <b>Telecanthus</b> is soft tissue canthal separation; hypertelorism is bony.',
          '<b>BPES</b> (blepharophimosis, ptosis, epicanthus inversus) is linked to FOXL2. <b>Type I</b> includes primary ovarian insufficiency, so refer for genetic counselling.',
          '<b>Marcus Gunn jaw-winking:</b> aberrant trigeminal input to the levator. <b>Ankyloblepharon filiforme adnatum:</b> fine bands joining the lids. <b>Cryptophthalmos:</b> absent or malformed lids (Fraser syndrome). <b>Goldenhar / OAV spectrum:</b> ocular surface, auricular and craniofacial anomalies.'])
        + pearl('Always think amblyopia: it is the vision-threatening part of paediatric lid disease.') },
      { type: 'read', title: 'Amblyopia, work-up and surgery', html:
        sec('Protect vision first', [
          'Visual-axis obstruction in infancy (for example a <b>5-month-old with the pupil persistently covered</b>) risks deprivation amblyopia and needs urgent assessment. Even milder ptosis needs serial refraction and amblyopia monitoring.',
          'Do a <b>cycloplegic refraction</b> and age-appropriate monocular vision testing: astigmatism and anisometropia cause amblyopia without full occlusion. Surgery does not remove refractive amblyopia.',
          'Infantile <b>haemangioma</b> can distort the cornea or block the visual axis; oral <b>propranolol</b> can reduce proliferating lesions with paediatric screening and monitoring. Large segmental facial haemangiomas may signal <b>PHACE</b>.',
          'Large colobomas threaten the cornea immediately: protect the surface and arrange urgent reconstruction. Visual urgency can justify ptosis repair <b>before</b> elective canthal reconstruction.'])
        + sec('Surgery', [
          'Poor levator function: <b>frontalis suspension</b>. Silicone is adjustable and avoids harvesting; fascia is limited by donor supply. Exposed or infected material needs assessment, removal or revision.',
          'Congenital levator fibrosis (and surgical shortening) can impair downgaze and closure. Unexplained paediatric <b>Horner</b> needs work-up for neuroblastoma.']) }]],

    ['eyelid', 'face', 'Facial nerve palsy, exposure and eyelid retraction', 'Core', 30, 'eyelid/face', 'after:ee', [
      { type: 'read', title: 'Exposure and the facial palsy patient', html:
        sec('Recognise', [
          'A peripheral facial palsy weakens <b>both forehead and lower face</b> on that side. Incomplete closure is <b>lagophthalmos</b>; <b>Bell phenomenon</b> offers some corneal protection.',
          'A <b>neurotrophic cornea</b> has reduced sensation, so breakdown can occur with few symptoms. Orbicularis weakness also impairs the lacrimal pump, causing tearing.',
          '<b>Progressive weakness over months, or other cranial neuropathies</b>, suggests tumour, infection or skull-base disease. <b>Combined trigeminal and facial neuropathy</b> is a corneal emergency.',
          '<b>Postparalytic synkinesis</b> (aberrant regeneration) couples mouth movement with involuntary eye closure; targeted low-dose botulinum toxin with retraining can help.'])
        + sec('Protect the eye', [
          'First line: lubrication and night-time protection. Partial lid closure (tarsorrhaphy) reduces the exposed corneal surface.',
          'While recovery is possible, maintain corneal protection and wait before permanent repair; operate earlier for functional threats.'])},
      { type: 'read', title: 'Reconstruction and lid retraction', html:
        sec('Facial palsy reconstruction', [
          '<b>Upper lid platinum or gold loading</b> adds closing force by gravity (best upright); trial external weights first. Exposed or infected implants need assessment, explant or revision.',
          '<b>Lateral canthal tightening</b> supports the lower lid. Severe cases need multivector work: midface support, grafting and canthal stabilisation, since a single manoeuvre may fail.',
          'Dynamic reanimation aims to restore active muscle-driven movement; timing and results vary.'])
        + sec('Retraction', [
          '<b>Upper lid retraction</b> from thyroid eye disease is treated by controlled recession or lengthening of the upper lid retractors; <b>lower lid retraction</b> may need a spacer to lengthen the middle or posterior lamella when retractor release is not enough.',
          'Lid height can change after strabismus surgery and with globe position, so coordinate timing with alignment surgery.',
          'Before judging apparent retraction, lift the ptotic fellow lid and re-measure: Hering\'s law can unmask a normal lid.']) }]],

    ['eyelid', 'infl', 'Eyelid inflammation, lashes and benign lesions', 'Core', 30, 'eyelid/infl', 'after:bleph', [
      { type: 'read', title: 'Inflammation and lash disorders', html:
        sec('Common conditions', [
          '<b>Chalazion:</b> blocked meibomian secretions with sterile granulomatous inflammation (lipid, giant cells). First line is warm compresses and lid hygiene. <b>External hordeolum</b> involves Zeis or Moll glands at a lash follicle.',
          '<b>Blepharitis</b> may be anterior (lashes) or posterior (meibomian). <b>Demodex</b> gives waxy cylindrical collarettes at the lash base. Ocular <b>rosacea</b> causes posterior blepharitis and telangiectasia.',
          '<b>Floppy eyelid syndrome:</b> lax, easily everted upper lids; screen for <b>obstructive sleep apnoea</b>, reduce night-time exposure and consider tightening.',
          '<b>Allergic contact dermatitis:</b> itch and eczema after allergen exposure. <b>Molluscum</b> can cause chronic follicular conjunctivitis through viral shedding.',
          '<b>Blepharochalasis:</b> recurrent oedema leading to atrophy and laxity. Reconstruct only after sustained quiescence.'])
        + pearl('A <b>recurrent chalazion-like lesion with madarosis in an older adult</b> is sebaceous carcinoma until biopsy shows otherwise.')
        + sec('Lashes and movement disorders', [
          'Madarosis has many causes (inflammation, tumour, systemic disease, scarring). <b>Distichiasis</b> is an accessory row; focal trichiasis is treated by directed electrolysis or follicle ablation.',
          '<b>Benign essential blepharospasm:</b> bilateral involuntary orbicularis contraction, treated with periocular botulinum toxin (watch for ptosis, dry eye, diffusion to the levator). <b>Apraxia of eyelid opening</b> is impaired initiation of lid elevation; reassess the pattern before raising the toxin dose.',
          '<b>Hemifacial spasm:</b> unilateral, often neurovascular compression at the facial nerve root exit zone; microvascular decompression or botulinum toxin.',
          '<b>Ocular mucous membrane pemphigoid:</b> DIF needs conjunctival tissue in suitable DIF transport medium and can be falsely negative; progressive cicatrisation warrants specialist reassessment and repeat biopsy.']) },
      { type: 'read', title: 'Benign eyelid lesions', html:
        sec('Recognise the lesion', [
          '<b>Xanthelasma:</b> lipid-laden macrophages; check lipid profile and cardiovascular risk. <b>Milia:</b> tiny keratin cysts. <b>Hidrocystoma:</b> translucent or blue fluid-filled sweat gland cyst. <b>Pyogenic granuloma:</b> lobular capillary proliferation after irritation or surgery; remove the trigger, treat, and send atypical lesions for histology.',
          '<b>Pilomatricoma:</b> hair matrix origin with calcification and ghost cells. <b>Seborrhoeic keratosis:</b> waxy, verrucous epidermal proliferation. <b>Squamous papilloma:</b> epithelial outgrowth with fibrovascular core.',
          '<b>Dermoid vs epidermoid:</b> dermoid cysts contain skin appendages and arise near sutures; fixed or atypical congenital dermoids need imaging for bony or intracranial extension. Remove the cyst wall completely, because drainage alone leaves secretory epithelium and spilled keratin provokes a foreign-body reaction.',
          '<b>Divided (kissing) naevi:</b> preserve lash-bearing margins and closure while assessing atypia.'])
        + pearl('<b>Red flags for malignancy:</b> new irregular enlargement, ulceration, madarosis or loss of margin architecture. Stable lesions with preserved lashes favour benign disease.') }]],

    ['orbit', 'oinf', 'Orbital and preseptal infection', 'Core', 30, 'orbit/oinf', 'after:orbit', [
      { type: 'read', title: 'Recognise and image', html:
        sec('Preseptal or orbital?', [
          '<b>Preseptal cellulitis</b> involves lid tissue in front of the septum. <b>Orbital cellulitis</b> adds pain on eye movement, restricted motility, proptosis, and may cause optic nerve or retinal compromise.',
          'The usual source is <b>paranasal sinusitis, especially ethmoid</b>, spreading across the lamina papyracea to a medial subperiosteal space.',
          'Selected mild preseptal cases can be treated as outpatients with oral antibiotics and close review; worsening or orbital signs need escalation. Postseptal infection usually means admission, IV broad-spectrum antibiotics and specialist input.',
          'Examine repeatedly: acuity, pupils, colour vision, motility and orbital findings.'])
        + sec('Imaging', [
          '<b>Contrast CT of the orbits and sinuses</b> shows inflammation, sinus disease and collections. Add <b>MRI with venous imaging</b> for intracranial extension or cavernous sinus thrombosis.']) },
      { type: 'read', title: 'Complications and the fungal emergency', html:
        sec('When to drain', [
          'A small medial subperiosteal abscess in a young child with intact vision that responds to treatment may be managed initially with IV antibiotics and close ENT and ophthalmology observation. <b>Worsening vision, failure to improve or high-risk findings</b> favour drainage.',
          'Superior collections and frontal sinus infection can extend intracranially. Dental sources need control and often anaerobic cover.',
          '<b>Compartment syndrome</b> in infection needs emergency pressure relief in addition to source control.',
          'Cavernous sinus thrombosis may involve several ocular motor nerves and cross to the other side.'])
        + sec('Invasive fungal disease', [
          '<b>Mucormycosis</b> is angioinvasive and causes ischaemic necrosis; <b>eschar may be absent early</b>. Suspect it with necrosis in an immunocompromised or ketoacidotic host.',
          'Urgent multidisciplinary care: <b>tissue diagnosis</b> (superficial cultures can be negative), systemic antifungals, debridement and correction of the predisposition (for example DKA).',
          '<b>Steroids</b> can mask or worsen uncontrolled infection. <b>Exenteration is not mandatory</b>; the decision weighs extent, viability, progression, systemic condition and chance of local control.']) }]],

    ['orbit', 'oinfl', 'Noninfectious orbital inflammation', 'Advanced', 30, 'orbit/oinfl', 'after:ted', [
      { type: 'read', title: 'The differential', html:
        sec('Entities', [
          '<b>Idiopathic orbital inflammation</b> is a diagnosis of exclusion. <b>Dacryoadenitis</b> gives superolateral lid swelling and an S-shaped lid. <b>Orbital myositis</b> causes pain, diplopia and limited movement; tendon involvement supports it but is not required.',
          '<b>IgG4-related disease:</b> lacrimal and salivary gland disease, extraocular muscle and trigeminal branch enlargement. <b>Serum IgG4 alone is neither sensitive nor specific</b>. Diagnosis needs histology (lymphoplasmacytic infiltrate, increased IgG4-positive plasma cells, compatible fibrosis) plus clinical correlation. Evaluate for other organ involvement.',
          '<b>GPA:</b> necrotising granulomatous vasculitis; PR3-ANCA supports it but can be negative, especially in localised disease, so pursue tissue and systemic assessment with rheumatology and nephrology.',
          '<b>Sarcoidosis:</b> granulomas are not specific, so obtain tissue and exclude infectious mimics. <b>Sclerosing inflammation</b> may respond incompletely to steroids and needs evaluation for specific causes.'])
        + pearl('<b>Biopsy before steroids when you can.</b> Steroids can obscure lymphoid histology and delay a lymphoma diagnosis. An increased IgG4 count or a clonal B-cell population needs expert pathology review.') },
      { type: 'read', title: 'Managing recurrence and persistent disease', html:
        sec('Principles', [
          'Exclude <b>orbital infection</b> before immunosuppressing, since it can mimic inflammation.',
          'Use specialist-directed <b>steroid-sparing immunomodulation</b> chosen by diagnosis, severity and toxicity.',
          'Persistent dysfunction may be <b>fixed structural damage</b> rather than active disease; avoid unnecessary immunosuppression.',
          'Recurrent disease: reassess the diagnosis for lymphoma, IgG4 disease and GPA, and consider biopsy.',
          'Balance biopsy risk against urgency near the optic nerve with multidisciplinary planning, without delaying vision-saving care.']) }]],

    ['orbit', 'otum', 'Orbital tumors and vascular lesions', 'Advanced', 40, 'orbit/otum', 'after:oinfl', [
      { type: 'read', title: 'Adult orbital and lacrimal gland tumors', html:
        sec('Entities and patterns', [
          '<b>Pleomorphic adenoma</b> (benign mixed tumor): remove <b>intact without capsule violation</b> when classic. Pain, infiltration or rapid growth suggests malignancy; plan biopsy and staging instead. <b>Adenoid cystic carcinoma</b> invades nerves (pain, sensory change) and needs multidisciplinary staging.',
          '<b>Extranodal marginal zone (MALT) lymphoma</b> is a common adnexal lymphoma that moulds to orbital anatomy. Take a representative <b>biopsy, not aggressive resection</b>, coordinate fresh tissue for flow cytometry and fixed tissue for histology, and stage with haematology-oncology.',
          '<b>Cavernous venous malformation:</b> circumscribed, intraconal, gradual mass effect. <b>Solitary fibrous tumor:</b> nuclear STAT6; long-term surveillance for late recurrence.',
          '<b>Metastases:</b> breast carcinoma is common; infiltrative disease can cause fibrosis with enophthalmos and restricted motility. Renal cell metastases can be hypervascular.',
          '<b>Optic nerve sheath meningioma:</b> sheath enhancement around a spared nerve. Fractionated radiotherapy can stabilise selected progressive cases; observation for stable preserved vision; surgery that sacrifices the nerve destroys vision. <b>Spheno-orbital meningioma</b> causes hyperostosis and proptosis.'])
        + pearl('Choose the surgical corridor by the lesion\'s relation to the optic nerve, and avoid crossing or retracting the nerve.') },
      { type: 'read', title: 'Paediatric orbit and vascular anomalies', html:
        sec('Paediatric lesions', [
          '<b>Rhabdomyosarcoma:</b> rapid proptosis in a child, an emergency work-up; desmin, myogenin and MyoD1 support the diagnosis; chemotherapy and risk-adapted local therapy, not radical surgery. Rapid paediatric proptosis needs urgent imaging.',
          '<b>Infantile haemangioma:</b> GLUT1 positive, proliferates then involutes (propranolol for selected cases). <b>Metastatic neuroblastoma</b> can cause raccoon eyes. <b>Langerhans cell histiocytosis</b> causes a lytic bone lesion; needs tissue and systemic assessment. <b>NF1</b> is linked to optic pathway glioma, usually followed with serial vision assessment.'])
        + sec('Vascular malformations', [
          '<b>Lymphatic/venolymphatic malformation:</b> acute expansion from haemorrhage (fluid-fluid levels); sclerotherapy for macrocystic components. Acute vision-threatening haemorrhage means check for compartment syndrome.',
          '<b>Distensible venous malformation:</b> proptosis that varies with venous pressure (Valsalva); thrombosis causes persistent enlargement and pain.',
          '<b>Carotid-cavernous fistula:</b> arterialised episcleral vessels and proptosis. Direct fistulas are high-flow; indirect fistulas use dural branches. Catheter angiography defines the anatomy. <b>Cortical venous reflux or progressive optic or retinal compromise</b> needs urgent neurovascular assessment.',
          'Pathway variants (PI3K-AKT-mTOR) drive some overgrowth and malformations. Unrecognised high-flow lesions can bleed severely.']) }]],

    ['orbit', 'osurg', 'Orbital surgery and the anophthalmic socket', 'Advanced', 35, 'orbit/osurg', 'after:trauma', [
      { type: 'read', title: 'Approaches and complications', html:
        sec('Choosing the approach', [
          '<b>Orbitotomy</b> approach follows lesion position: <b>upper lid crease</b> for anterior superior lesions, <b>lateral orbitotomy</b> for lateral and some deeper lesions, <b>endoscopic endonasal</b> for selected medial lesions (involve ENT). Always define the relationship to nerve, muscles and vessels in multiple planes.',
          '<b>Navigation</b> assists localisation but depends on registration accuracy and tissue shift; verify landmarks before proceeding. Keep the periorbita as a barrier to limit prolapse of orbital soft tissue until you must open it.',
          'Send <b>separate sterile specimens for microbiology and representative tissue for histology</b>; lymphoma, infection and other disease need different handling.'])
        + sec('Complications to watch for', [
          'New <b>visual loss with an RAPD</b> after surgery is an emergency (haemorrhage, ischaemia or direct nerve injury). A normal IOP does not exclude posterior compression. Control bleeding under direct view.',
          'Roof work can cause <b>CSF leak</b> and intracranial injury; clear rhinorrhoea needs prompt assessment. Floor and medial work risks lower lid retractors and inferior oblique. Prolonged retraction can impair perfusion or injure the optic nerve; diplopia follows muscle damage.']) },
      { type: 'read', title: 'Enucleation, evisceration and the socket', html:
        sec('Procedures', [
          '<b>Enucleation</b> removes the globe; <b>evisceration</b> keeps the sclera; <b>exenteration</b> is radical orbital removal for selected advanced malignancy or destructive disease. If an intraocular tumor cannot be excluded, enucleate with an intact globe for pathology. In <b>retinoblastoma</b>, avoid globe violation and obtain an appropriate optic nerve specimen.',
          'An implant replaces orbital volume (it cannot restore vision). A conformer maintains the fornices; the <b>ocularist</b> fits the custom prosthesis. Before irreversible surgery for a painful eye, assess the cause of pain, visual potential, alternatives and expectations.'])
        + sec('Socket problems', [
          '<b>Post-enucleation socket syndrome:</b> volume deficiency, superior sulcus hollowing, apparent ptosis and lower lid laxity. <b>Optimise implant volume and prosthesis fit before ptosis surgery.</b>',
          '<b>Implant exposure:</b> management depends on exposure size, tissue quality, implant type and progression; infection or persistent exposure may need removal or exchange. Options include dermis-fat graft for volume and oral mucous membrane for lining.',
          '<b>Contracted socket</b> impairs prosthesis retention and needs reconstruction. After radiation, rebuild with vascularised tissue and durable lining and fornices. Mucoid discharge has many causes (dryness, poor fit, deposits, inflammation).']) }]]
  ];

  /* quiz step built from the question bank */
  const quizFor = key => { const ids = (window.QMOD || {})[key] || [], by = Object.fromEntries(window.QBANK.map(q => [q.id, q]));
    const qs = ids.map(i => by[i]).filter(Boolean).sort((a, b) => a.lv - b.lv || (a.id > b.id ? 1 : -1)); const out = [], n = Math.min(6, qs.length);
    for (let i = 0; i < n; i++) out.push(qs[Math.floor(i * qs.length / n)]);
    return { type: 'quiz', title: 'Check your understanding', questions: out.map(q => ({ q: q.q, o: q.o, a: q.a, why: q.why })) }; };

  newMods.forEach(([cid, id, title, level, minutes, key, pos, steps]) => {
    const c = C(cid), m = { id, title, level, minutes, steps: [...steps, quizFor(key)] };
    const after = pos.split(':')[1], at = c.modules.findIndex(x => x.id === after);
    c.modules.splice(at < 0 ? c.modules.length : at + 1, 0, m);
  });
  const oo = ['orbit', 'oinf', 'ted', 'oinfl', 'otum', 'trauma', 'osurg']; C('orbit').modules.sort((x, y) => oo.indexOf(x.id) - oo.indexOf(y.id));
  window.COURSES.forEach(c => c.modules.forEach(m => { m.steps = m.steps.filter(s => s.type !== 'cards'); }));
  const t = C('eyelid'); t.tagline = 'Anatomy, ptosis, malposition, congenital disease, facial palsy, inflammation, blepharoplasty, tumours and reconstruction.';
  C('orbit').tagline = 'Anatomy, infection, inflammation, thyroid eye disease, tumours, trauma and orbital surgery.';
})();
