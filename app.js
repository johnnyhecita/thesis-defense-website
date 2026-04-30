const sections = [
  {
    id: "quick-defense",
    title: "Quick Defense Story: What Your Study Is Really About",
    kicker: "Foundation",
    summary: "Use this first when the panel asks you to summarize the whole study.",
    defense: "Our study designs and evaluates a prototype distributed object storage system that reduces the usefulness of compromised storage nodes. Instead of storing a complete file in one place, the client divides the file into shards, adds dummy shards, shuffles the set, encrypts each shard, and distributes them across four WAN-connected nodes. The key idea is that a compromised node should reveal only limited, encrypted, disordered, and incomplete data, not a reconstructable object.",
    details: `
      <div class="grid-3">
        <div class="mini-card"><span class="badge">Problem</span><h3>Centralized or weakly protected storage can expose too much.</h3><p>If one server, privileged account, or storage node is compromised, attackers may gain access to meaningful data. Sharding alone improves distribution, but it does not automatically guarantee confidentiality if enough useful shards are collected.</p></div>
        <div class="mini-card"><span class="badge">Solution</span><h3>Layer protection before storage.</h3><p>The client processes the object before it leaves the device. This is important because storage nodes are treated as untrusted. The storage nodes only receive encrypted shards, not the reconstruction map or complete file.</p></div>
        <div class="mini-card"><span class="badge">Evaluation</span><h3>Measure reconstruction difficulty.</h3><p>The study compares a baseline system against the proposed system using combinatorial complexity, reconstruction feasibility, brute-force reconstruction time, and per-shard decryption success rate.</p></div>
      </div>
    `,
    qa: [
      ["What is the simplest way to explain your thesis?", "It is a security-focused distributed storage prototype. The system makes compromised storage nodes less useful by ensuring each node stores only encrypted, shuffled, incomplete shards without the reconstruction map."],
      ["What is your main contribution?", "The contribution is the design and evaluation of a layered client-side security pipeline: sharding, dummy shard injection, shuffling, per-shard encryption, local reconstruction metadata, and node-compromise simulation."],
      ["Are you claiming that the system is unbreakable?", "No. The study claims increased resistance under a bounded adversary model. It does not claim protection if the client device, local reconstruction map, or keys are compromised."],
      ["Why is Chapter 2 not discussed in this website?", "Because this website is prepared specifically for Chapter 1 objectives/scope/delimitations and Chapter 3 methodology, as requested. The literature review is not the focus here."],
    ]
  },
  {
    id: "chapter1-objectives",
    title: "Chapter 1: Objectives of the Study",
    kicker: "Chapter 1 Only",
    summary: "Your objectives define exactly what you promise to design, simulate, and evaluate.",
    defense: "The main objective is to design, develop, and evaluate a sharding-based distributed storage system with client-side obfuscation and per-shard encryption to improve confidentiality and resistance to node compromise over a WAN.",
    details: `
      <ol>
        <li><strong>Design and develop the system.</strong> This means building a prototype that shards objects into fixed-size segments, applies client-side obfuscation, stores a secure local reconstruction map, and distributes shards across multiple WAN nodes.</li>
        <li><strong>Simulate unauthorized reconstruction attempts.</strong> This means intentionally creating controlled attack scenarios where one, two, or three storage nodes are compromised and attackers attempt to reconstruct the original object using only accessible shards.</li>
        <li><strong>Evaluate using security metrics.</strong> This means comparing the proposed system against a baseline system using C, F, BFRT, and S.</li>
      </ol>
      <div class="defense-line"><strong>Defense framing:</strong> Do not present the objective as “creating a perfect secure storage system.” Present it as “quantifying how much additional reconstruction resistance is gained when sharding is combined with client-side obfuscation and per-shard encryption.”</div>
    `,
    qa: [
      ["Why do you need three objectives?", "Because the study has three stages: build the system, attack-test it under controlled node compromise, and evaluate the results mathematically and comparatively."],
      ["What is the difference between objective 1 and objective 3?", "Objective 1 is about implementation. Objective 3 is about evaluation. You first build the pipeline, then you measure whether the pipeline actually improves resistance compared with the baseline."],
      ["What exactly will be compared?", "The baseline performs basic sharding and distribution. The proposed system adds dummy shards, shuffling, and per-shard encryption with client-side metadata retention. The comparison shows whether those extra mechanisms increase attack difficulty."],
      ["Why use metrics instead of just saying the system is secure?", "Because defense panels expect measurable evidence. Metrics allow you to show security improvement through search space, permutation difficulty, estimated brute-force time, and decryption probability."],
    ]
  },
  {
    id: "chapter1-scope",
    title: "Chapter 1: Scope and Delimitations",
    kicker: "Chapter 1 Only",
    summary: "This section protects you during defense because it defines what the study covers and what it does not claim to solve.",
    defense: "The study is a prototype-level WAN-based distributed object storage system using four laptop nodes. It focuses on confidentiality and node-compromise resistance through sharding, dummy shard injection, shuffling, per-shard encryption, and client-side reconstruction metadata. It does not claim enterprise deployment, new cryptographic algorithm design, protection from client compromise, or full coverage of network-level attacks like DDoS or traffic analysis.",
    details: `
      <div class="grid-2">
        <div class="card"><h3>Inside the Scope</h3><ul><li>Prototype distributed object storage system.</li><li>WAN environment using WebRTC with STUN/TURN support.</li><li>Four laptop nodes.</li><li>Client-side sharding, obfuscation, and encryption.</li><li>Controlled node compromise simulations.</li><li>Comparison between baseline and proposed systems.</li><li>Metrics: C, F, BFRT, S, and enhanced BFRT if used in final evaluation.</li></ul></div>
        <div class="card"><h3>Outside the Scope / Delimitations</h3><ul><li>Not commercial or enterprise-ready.</li><li>Does not create new encryption algorithms.</li><li>UI is limited to basic upload, download, and reconstruction.</li><li>Does not protect data if the client device or reconstruction map is compromised.</li><li>Does not fully address DDoS, traffic analysis, or physical sabotage.</li><li>Full node compromise is outside the bounded adversary model.</li></ul></div>
      </div>
      <div class="defense-line"><strong>Important defense move:</strong> When panelists point out limitations, do not sound defensive. Say: “Yes, that is intentionally delimited. We bounded the study so we could evaluate node-compromise reconstruction resistance clearly and repeatably.”</div>
    `,
    qa: [
      ["Why only four laptop nodes?", "Because the study is prototype-level. Four nodes are enough to demonstrate distribution, partial compromise, collusion scenarios, and comparative reconstruction difficulty while keeping the experiment feasible and controlled."],
      ["Why not enterprise deployment?", "Enterprise deployment would require additional concerns such as fault tolerance at scale, production authentication, compliance, monitoring, load balancing, disaster recovery, and hardened key management. Those are valid future work, but beyond this prototype."],
      ["What happens if the reconstruction map is stolen?", "That is a declared delimitation. The system’s security assumes the client-side map and keys remain protected. If they are compromised, confidentiality or recoverability cannot be guaranteed."],
      ["Why not protect against DDoS?", "The study focuses on data confidentiality and reconstruction resistance, not service availability under denial-of-service attacks. DDoS mitigation would require a different evaluation framework."],
    ]
  },
  {
    id: "chapter3-overview",
    title: "Chapter 3: Methodology Overview",
    kicker: "Chapter 3",
    summary: "Chapter 3 explains how the system will be designed, implemented, attacked in controlled conditions, and evaluated.",
    defense: "The methodology uses an experimental and developmental research design. It follows three major phases: system development, node-compromise simulation, and evaluation. This is appropriate because the study is not only conceptual; it must build a working prototype and test whether the proposed protection mechanisms increase reconstruction difficulty.",
    details: `
      <div class="grid-3">
        <div class="mini-card"><h3>1. Development Phase</h3><p>Design the architecture, implement the client-side processing pipeline, configure WAN communication, and prepare storage nodes.</p></div>
        <div class="mini-card"><h3>2. Simulation Phase</h3><p>Run controlled node-compromise scenarios against baseline and proposed systems. Attackers extract shards from compromised nodes and attempt reconstruction.</p></div>
        <div class="mini-card"><h3>3. Evaluation Phase</h3><p>Compute security metrics, compare baseline vs proposed results, and interpret whether the layered design improves resistance.</p></div>
      </div>
      <p>The method is comparative because the proposed system is not evaluated alone. It is compared against a simpler baseline to show whether the additional security layers produce measurable improvement.</p>
    `,
    qa: [
      ["Why use experimental and developmental research design?", "Developmental research is needed because the system is built as a prototype. Experimental research is needed because the prototype is tested under controlled attack scenarios."],
      ["Why compare with a baseline?", "Without a baseline, the study cannot show improvement. The baseline represents basic sharding/distribution, while the proposed model shows the effect of adding obfuscation and encryption."],
      ["What makes the experiment controlled?", "The same objects, file sizes, node count, sharding parameters, and attack cases are used across baseline and proposed systems so that differences in results come from the security mechanisms, not random setup changes."],
    ]
  },
  {
    id: "multiple-designs",
    title: "Chapter 3 Focus: Multiple Designs",
    kicker: "Design Alternatives",
    summary: "The three designs show how your system evolved from simple automation to stronger controlled access and metadata protection.",
    defense: "The multiple designs were compared to determine which architecture best balances security, feasibility, usability, scalability, and ethical handling. Design 3 is selected because it keeps reconstruction metadata under uploader control, integrates authentication, and avoids exposing the most sensitive reconstruction information to other nodes.",
    details: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Design</th><th>Main Idea</th><th>Strength</th><th>Weakness / Trade-off</th><th>Defense Interpretation</th></tr></thead>
          <tbody>
            <tr><td><strong>Design 1</strong></td><td>Automated client-side fragmentation, dummy injection, shuffling, key generation, encryption, and distribution.</td><td>Very easy to use and highly feasible for repeatable prototype testing.</td><td>Less complete for multi-user request approval and controlled access.</td><td>Good for proving the core security pipeline, but not strongest for access-control scenarios.</td></tr>
            <tr><td><strong>Design 2</strong></td><td>Adds authentication, public/private keys, request approval, and encrypted metadata sharing to requesting nodes.</td><td>More flexible because approved requesters can reconstruct locally.</td><td>Riskier because reconstruction metadata leaves the uploader’s client, even if encrypted.</td><td>Useful for decentralization, but introduces security and ethical risk around metadata exposure.</td></tr>
            <tr><td><strong>Design 3</strong></td><td>Authentication-integrated controlled access model where reconstruction happens on uploader side and metadata is not shared.</td><td>Strongest confidentiality and ethical handling; uploader keeps metadata, access approval, and deletion control.</td><td>More dependent on uploader availability and more complex client-side logic.</td><td>Best fit because the study prioritizes node-compromise resistance and confidentiality over maximum sharing flexibility.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="defense-line"><strong>Panel-ready answer:</strong> “Design 3 was chosen not because it is the easiest, but because it best matches our security objective. The most sensitive asset is the reconstruction metadata. Therefore, the design that avoids sharing it provides stronger node-compromise resistance.”</div>
    `,
    qa: [
      ["Why did you create three designs instead of one?", "Because design comparison demonstrates engineering decision-making. It shows that the final architecture was selected through constraints and trade-offs, not personal preference."],
      ["Why is Design 3 better than Design 1 if Design 1 is easier?", "Design 1 is easier and highly feasible, but Design 3 adds authentication, controlled access, and stricter metadata protection. Since confidentiality is the highest priority, Design 3 is more aligned with the study."],
      ["Why not choose Design 2 since it supports decentralized reconstruction?", "Design 2 improves flexibility but requires metadata sharing. Because metadata contains shard order, locations, and decryption references, sharing it increases risk. Design 3 reduces that risk by keeping metadata local to the uploader."],
      ["Is Design 3 less scalable because the uploader must reconstruct?", "Yes, that is a trade-off. Design 3 favors confidentiality and controlled access over maximum decentralization. Future work can explore secure delegated reconstruction without exposing metadata."],
    ]
  },
  {
    id: "design-constraints",
    title: "Chapter 3 Focus: Design Constraints and Rating Justification",
    kicker: "Most Important Defense Section",
    summary: "This is where you justify why each design received its score and why the final design is reasonable.",
    defense: "The design constraints were selected based on the study’s actual goals: confidentiality, node-compromise resistance, prototype feasibility, basic usability, adaptability, and ethical handling of reconstruction information. The weights prioritize security first because the study’s main problem is unauthorized reconstruction after node compromise.",
    details: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Constraint</th><th>Weight</th><th>Why This Weight Is Justified</th><th>How To Explain During Defense</th></tr></thead>
          <tbody>
            <tr><td><strong>Security and Node-Compromise Resistance</strong></td><td>35%</td><td>This is the highest because the main purpose is to protect object confidentiality even when nodes are compromised.</td><td>“If this criterion is weak, the study fails its central purpose.”</td></tr>
            <tr><td><strong>Experimental Fitness and Implementation Feasibility</strong></td><td>25%</td><td>The system must be buildable and testable in a four-laptop WAN prototype. An ideal design that cannot be implemented consistently is not useful for this study.</td><td>“We needed a design that can produce repeatable, controlled simulation data.”</td></tr>
            <tr><td><strong>Usability and Configuration Reliability</strong></td><td>15%</td><td>The UI is intentionally basic, but user mistakes can weaken security. Automation reduces incorrect configuration.</td><td>“Security must not depend too much on perfect manual user choices.”</td></tr>
            <tr><td><strong>Scalability and Adaptability</strong></td><td>10%</td><td>The prototype is small-scale, so scalability matters, but it is not the primary evaluation target.</td><td>“We considered future expansion, but we did not over-prioritize enterprise-scale performance.”</td></tr>
            <tr><td><strong>Ethical Constraints</strong></td><td>15%</td><td>The system handles sensitive data and attack simulations, so privacy, controlled testing, and responsible metadata handling matter.</td><td>“The attack simulations are bounded and used only for evaluation.”</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Rating Justification by Design</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Design</th><th>Security</th><th>Feasibility</th><th>Usability</th><th>Scalability</th><th>Ethical</th><th>Total Defense Logic</th></tr></thead>
          <tbody>
            <tr><td><strong>Design 1</strong><br>4.30</td><td><strong>4/5</strong> because it uses sharding, dummy shards, shuffling, and encryption, but lacks stronger controlled access.</td><td><strong>5/5</strong> because automation makes it easiest to implement and repeat in a prototype.</td><td><strong>5/5</strong> because users make minimal technical decisions.</td><td><strong>3/5</strong> because it works for the prototype but has limited future access-control extensibility.</td><td><strong>4/5</strong> because metadata stays client-side, but request handling is not fully developed.</td><td>Strong and simple, but not the best controlled-access model.</td></tr>
            <tr><td><strong>Design 2</strong><br>3.70</td><td><strong>4/5</strong> because it has strong mechanisms, but metadata sharing creates residual risk.</td><td><strong>4/5</strong> because public/private key exchange and requester reconstruction add complexity.</td><td><strong>3/5</strong> because users and nodes handle more steps.</td><td><strong>4/5</strong> because decentralized reconstruction can scale access better.</td><td><strong>3/5</strong> because sharing reconstruction metadata increases accountability and misuse concerns.</td><td>Flexible, but less aligned with strict metadata confidentiality.</td></tr>
            <tr><td><strong>Design 3</strong><br>4.40</td><td><strong>5/5</strong> because it keeps metadata local, uses authentication, and gives owner-controlled access.</td><td><strong>4/5</strong> because it is feasible, though client-side logic is more complex than Design 1.</td><td><strong>4/5</strong> because authentication and approval add steps, but the security pipeline remains automated.</td><td><strong>3/5</strong> because uploader-side reconstruction may limit large-scale sharing.</td><td><strong>5/5</strong> because it minimizes exposure of reconstruction information and supports responsible testing.</td><td>Best overall because it matches the confidentiality-centered purpose of the study.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="defense-line"><strong>Critical point:</strong> Do not say Design 3 is perfect. Say it is the most appropriate for the study’s priority ranking. Engineering design is about choosing the best fit under constraints, not finding a design with no weakness.</div>
    `,
    qa: [
      ["Why is security 35% and not 50%?", "Because security is the highest priority, but the design also has to be implementable, testable, usable, adaptable, and ethical. A 35% weight still makes security the dominant criterion without ignoring practical constraints."],
      ["Why did Design 3 receive only 3 in scalability?", "Because uploader-controlled reconstruction is more secure but can become a bottleneck if many users request many objects. Since the study is prototype-level, this is acceptable and identified as a trade-off."],
      ["Why did Design 1 get higher feasibility than Design 3?", "Design 1 is more automated and simpler, so it is easier to implement and repeat. Design 3 has extra authentication, approval, and controlled access logic, making it slightly more complex."],
      ["Why did Design 2 receive the lowest total?", "Because it shares reconstruction metadata with requesting nodes. Even when encrypted, that metadata is powerful because it enables reconstruction. That weakens confidentiality and ethical control compared with Design 3."],
      ["What if the panel questions the subjectivity of ratings?", "Acknowledge that design rubrics involve judgment, then explain that the ratings are based on defined criteria, study objectives, and the security impact of each design decision. You can strengthen future work by adding expert validation or sensitivity analysis of weights."],
    ]
  },
  {
    id: "trade-offs",
    title: "Chapter 3 Focus: Trade-Offs",
    kicker: "Engineering Judgment",
    summary: "Trade-offs show that every security improvement has a cost in complexity, usability, performance, or scalability.",
    defense: "The proposed design improves confidentiality and reconstruction resistance, but it introduces trade-offs: more client-side processing, more metadata dependence, possible reconstruction delay, and limited scalability due to uploader-controlled access. These trade-offs are acceptable because the study’s priority is controlled node-compromise resistance, not enterprise-scale throughput.",
    details: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Decision</th><th>Benefit</th><th>Cost / Trade-off</th><th>How To Defend It</th></tr></thead>
          <tbody>
            <tr><td>Client-side processing</td><td>Data is protected before leaving the user device.</td><td>Client needs more computation and must protect metadata.</td><td>Appropriate because storage nodes are treated as untrusted.</td></tr>
            <tr><td>Dummy shard injection</td><td>Increases uncertainty and combinatorial complexity.</td><td>Consumes extra storage and transfer bandwidth.</td><td>Worth it because the objective is to make reconstruction harder after compromise.</td></tr>
            <tr><td>Shard shuffling</td><td>Conceals original order and increases reconstruction feasibility factor F.</td><td>Requires accurate metadata to restore order.</td><td>Controlled because metadata stays on the client side.</td></tr>
            <tr><td>Per-shard encryption</td><td>One exposed shard remains unreadable without the key.</td><td>Encryption/decryption adds processing overhead.</td><td>Acceptable because the study prioritizes confidentiality.</td></tr>
            <tr><td>Uploader-side reconstruction in Design 3</td><td>Reconstruction metadata is not shared externally.</td><td>Requester depends on uploader availability and approval.</td><td>Chosen because metadata protection is more important than convenience in this study.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    qa: [
      ["What is the biggest trade-off of your system?", "The biggest trade-off is stronger confidentiality versus higher complexity and dependence on client-side metadata. The design is more secure against compromised nodes but requires careful client-side key and metadata management."],
      ["Does dummy shard injection waste storage?", "Yes, it intentionally adds overhead. However, that overhead is the cost of increasing attacker uncertainty. In security engineering, controlled overhead can be justified if it significantly increases attack difficulty."],
      ["Does encryption slow the system?", "Yes, but at prototype scale the delay is acceptable. The study can measure performance enough to ensure testing remains practical, but the main evaluation is security-focused."],
      ["Why not prioritize speed?", "Because the research problem is confidentiality after node compromise. Speed is important, but it is not the main contribution of the study."],
    ]
  },
  {
    id: "functional-requirements",
    title: "Chapter 3 Focus: Functional Requirements",
    kicker: "What the System Must Do",
    summary: "Functional requirements describe the actual actions and services the system must perform.",
    defense: "The functional requirements ensure that the prototype supports authenticated use, object upload, sharding, obfuscation, per-shard encryption, distributed storage, metadata generation, reconstruction, controlled access, node-compromise simulation, and metric generation.",
    details: `
      <div class="grid-2">
        <div class="card"><h3>Core User Functions</h3><ul><li>Register/login before using the client.</li><li>Select and upload a local object.</li><li>Download and reconstruct authorized objects.</li><li>Request access when another user owns the object.</li></ul></div>
        <div class="card"><h3>Core Security Functions</h3><ul><li>Split object into shards.</li><li>Inject dummy shards.</li><li>Shuffle shard order.</li><li>Encrypt each shard individually.</li><li>Generate and secure reconstruction metadata.</li></ul></div>
        <div class="card"><h3>Storage Functions</h3><ul><li>Distribute encrypted shards across WAN nodes.</li><li>Ensure each node stores only partial data.</li><li>Retrieve required shards during reconstruction.</li><li>Support WebRTC-based node communication.</li></ul></div>
        <div class="card"><h3>Evaluation Functions</h3><ul><li>Simulate one-node compromise.</li><li>Simulate two- or three-node collusion.</li><li>Attempt reconstruction from compromised shards.</li><li>Generate C, F, BFRT, S, and related evaluation outputs.</li></ul></div>
      </div>
    `,
    qa: [
      ["Which functional requirement is most important?", "The most important is secure client-side processing and metadata handling because the security of the whole system depends on ensuring that storage nodes never receive the reconstruction map or usable complete object information."],
      ["Why include user authentication if the study is about storage?", "Authentication supports controlled access and accountability. It prevents unrestricted access to upload, download, and reconstruction functions."],
      ["Why must the system generate metrics?", "The metrics are needed to evaluate whether the proposed design improves security compared with the baseline. Without metrics, the study would only be descriptive."],
      ["Are upload and download enough for the UI?", "Yes for this prototype. The scope intentionally limits the interface to basic object upload, download, and reconstruction so the researchers can focus on security design and evaluation."],
    ]
  },
  {
    id: "non-functional-requirements",
    title: "Chapter 3 Focus: Non-Functional Requirements",
    kicker: "How Well the System Must Work",
    summary: "Non-functional requirements define the quality attributes of the system, not just the actions it performs.",
    defense: "The primary non-functional requirement is security, especially confidentiality. Other non-functional requirements include data confidentiality, performance, scalability/adaptability, reliability, usability, maintainability, feasibility, and ethical handling. These qualities ensure the prototype remains secure, testable, understandable, and responsible within the declared scope.",
    details: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Requirement</th><th>Meaning in Your Study</th><th>Defense Explanation</th></tr></thead>
          <tbody>
            <tr><td>Security</td><td>Use layered mechanisms and zero-trust assumptions so compromised nodes do not reveal reconstructable data.</td><td>Security is the central quality because the system exists to reduce node-compromise risk.</td></tr>
            <tr><td>Data Confidentiality</td><td>Nodes expose only limited encrypted shards, not the complete object or reconstruction metadata.</td><td>Confidentiality is protected through both encryption and structural obfuscation.</td></tr>
            <tr><td>Performance</td><td>Upload, processing, distribution, retrieval, and reconstruction must remain practical for prototype testing.</td><td>The study accepts overhead but not so much that experiments become unusable.</td></tr>
            <tr><td>Scalability and Adaptability</td><td>The prototype should support different object sizes and show possible extension beyond four nodes.</td><td>Current scale is limited, but the design should not be completely rigid.</td></tr>
            <tr><td>Reliability</td><td>Objects should reconstruct correctly when required shards and metadata are available.</td><td>Security is not enough if authorized recovery fails.</td></tr>
            <tr><td>Usability</td><td>Basic UI must reduce configuration errors.</td><td>Usability matters because wrong user choices can weaken security.</td></tr>
            <tr><td>Maintainability</td><td>Code and algorithms should be organized for future researchers.</td><td>Important because the system is a prototype that may be extended.</td></tr>
            <tr><td>Ethical Handling</td><td>Attack simulations must stay bounded and reconstruction data must not be unnecessarily exposed.</td><td>This prevents misuse and keeps the experiment responsible.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    qa: [
      ["How are functional and non-functional requirements different?", "Functional requirements are what the system does. Non-functional requirements are how well, how securely, how reliably, and how responsibly it does those functions."],
      ["Why is confidentiality separated from security?", "Security is broader, while confidentiality is the specific protected property most central to this study. Separating it clarifies that the main goal is preventing meaningful data exposure."],
      ["What non-functional requirement is weakest?", "Scalability is intentionally limited because the system is a four-node prototype. You can defend this as a delimitation and recommend larger-scale testing for future work."],
      ["Why mention maintainability in a prototype?", "Because future researchers may build on the system. Organized code and documented algorithms make the research more reusable."],
    ]
  },
  {
    id: "adversary-model",
    title: "Chapter 3 Focus: Adversary Model",
    kicker: "Attack Boundaries",
    summary: "The adversary model defines what the attacker can and cannot do. This prevents overclaiming.",
    defense: "The study uses a bounded node-compromised adversary model. The attacker may compromise a limited number of storage nodes and extract shards from them, but the attacker cannot compromise the client device, cannot access the reconstruction metadata, cannot obtain per-shard keys, and cannot bypass WebRTC cryptographic protections.",
    details: `
      <div class="grid-2">
        <div class="card"><h3>Attacker Capabilities</h3><ul><li>Compromise one storage node in a non-colluding scenario.</li><li>Compromise two or three storage nodes in colluding scenarios.</li><li>Extract all shards stored on compromised nodes.</li><li>Analyze shards for patterns or metadata trails.</li><li>Attempt partial or full object reconstruction.</li></ul></div>
        <div class="card"><h3>Attacker Limitations</h3><ul><li>No access to client-side reconstruction map.</li><li>No access to per-shard encryption keys.</li><li>No compromise of the uploader/client device.</li><li>No full-system compromise.</li><li>No cryptographic break of WebRTC or encryption libraries.</li></ul></div>
      </div>
      <h3>Why These Boundaries Matter</h3>
      <p>If the attacker is allowed to compromise everything, no storage architecture can guarantee confidentiality. A research adversary model must be realistic but bounded. Your model asks: under partial node compromise, does the proposed design make reconstruction harder than the baseline?</p>
    `,
    qa: [
      ["Why exclude client compromise?", "Because the system is specifically about storage node compromise. If the client and reconstruction map are compromised, the attacker has the information needed for legitimate reconstruction. That is outside the study’s scope."],
      ["Why exclude full node compromise?", "Full compromise of all nodes falls outside the bounded model. The study focuses on one, two, and three compromised nodes to evaluate partial compromise resistance in a four-node prototype."],
      ["What is the difference between non-colluding and colluding adversary?", "A non-colluding adversary uses shards from only one compromised node. A colluding adversary combines shards from multiple compromised nodes to increase reconstruction chances."],
      ["Is the adversary model too weak?", "It is bounded, not weak. It represents the specific threat the study addresses: partial storage-node compromise without client compromise. The limitation is openly stated and can be extended in future work."],
    ]
  },
  {
    id: "simulation-setup",
    title: "Chapter 3 Focus: Simulation Setup and Attack Procedure",
    kicker: "Evaluation Design",
    summary: "The simulation setup explains how you will test the baseline and proposed systems fairly.",
    defense: "The simulation uses four laptop nodes communicating through WebRTC with STUN/TURN support. Two configurations are tested: baseline basic sharding/distribution, and proposed sharding plus dummy injection, shuffling, per-shard encryption, and client-side metadata retention. The same objects, sizes, and sharding parameters should be used for fairness.",
    details: `
      <div class="grid-3">
        <div class="mini-card"><h3>1-Node Compromise</h3><p>Weak attack. The attacker extracts shards from one node only. Expected result: failure or very limited partial reconstruction, especially in proposed system.</p></div>
        <div class="mini-card"><h3>2-Node Compromise</h3><p>Moderate collusion. The attacker combines shards from two nodes. Expected result: baseline becomes more vulnerable, while proposed system remains harder due to dummy shards, shuffling, and encryption.</p></div>
        <div class="mini-card"><h3>3-Node Compromise</h3><p>Strong bounded attack. The attacker has many shards but still lacks reconstruction metadata and keys. This is the hardest test within the study’s declared boundary.</p></div>
      </div>
      <h3>Attack Procedure Explanation</h3>
      <ol>
        <li>Prepare the same file/object for baseline and proposed configurations.</li>
        <li>Process and distribute shards across four nodes.</li>
        <li>Select compromise case: one, two, or three nodes.</li>
        <li>Extract all shards available from compromised nodes.</li>
        <li>Attempt to identify real shards, reorder them, decrypt them if applicable, and reconstruct the object.</li>
        <li>Record success, partial reconstruction, or failure.</li>
        <li>Compute C, F, BFRT, and S, then compare baseline and proposed results.</li>
      </ol>
      <div class="defense-line"><strong>Fairness rule:</strong> Use the same file sizes and shard parameters across baseline and proposed systems. Otherwise, the panel can question whether the security improvement came from the mechanism or from different test conditions.</div>
    `,
    qa: [
      ["Why use WebRTC with STUN/TURN?", "WebRTC supports peer-to-peer communication, while STUN/TURN helps nodes connect across NAT and firewall conditions. This helps simulate WAN-style distributed conditions."],
      ["Why is the originating node excluded from compromise?", "Because the originating/uploader node may hold reconstruction metadata. Compromising it would become a client compromise case, which is outside the bounded storage-node adversary model."],
      ["How do you classify attack outcomes?", "Success means full object reconstruction. Partial reconstruction means some meaningful data is recovered but not the full object. Failure means the attacker cannot reconstruct meaningful data."],
      ["What should be logged during simulations?", "Log compromised nodes, number of shards extracted, number of real and dummy shards encountered if known to evaluator, reconstruction attempts, time elapsed, outcome, and calculated metrics."],
    ]
  },
  {
    id: "metrics",
    title: "Chapter 3: Metrics and Data Treatment",
    kicker: "How Results Become Evidence",
    summary: "Metrics turn the simulation into measurable evidence that can be compared.",
    defense: "The evaluation uses mathematical metrics to estimate attacker difficulty. Combinatorial complexity C measures shard selection difficulty, reconstruction feasibility F measures ordering difficulty, BFRT converts total attempts into time, and per-shard decryption success rate S accounts for encryption uncertainty in the proposed system.",
    details: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Metric</th><th>Formula</th><th>Meaning</th><th>Expected Baseline vs Proposed</th></tr></thead>
          <tbody>
            <tr><td>C</td><td>C = t! / (r!(t-r)!)</td><td>Number of possible ways to select real shards from accessible shards.</td><td>Proposed should be higher because dummy shards increase t and confuse selection.</td></tr>
            <tr><td>F</td><td>F = r!</td><td>Number of possible shard orderings after shuffling.</td><td>Proposed should be higher or more meaningful because shuffling hides original order.</td></tr>
            <tr><td>N</td><td>N = C × F</td><td>Total reconstruction attempts needed across combinations and permutations.</td><td>Proposed should create a much larger search space.</td></tr>
            <tr><td>BFRT</td><td>BFRT = N / R</td><td>Estimated time if attacker tries R attempts per second.</td><td>Proposed should increase brute-force time.</td></tr>
            <tr><td>S</td><td>S = 0.5^r</td><td>Probability-like success factor for decrypting all required shards in the proposed system.</td><td>Baseline may treat S as 1 because no per-shard encryption factor is applied.</td></tr>
          </tbody>
        </table>
      </div>
      <p>During defense, explain metrics through intuition: dummy shards make it harder to choose the right pieces, shuffling makes it harder to arrange them, encryption makes it harder to read them, and BFRT expresses the total difficulty as time.</p>
    `,
    qa: [
      ["What do t and r mean?", "t is the total accessible shards available to the attacker, including real and dummy shards. r is the number of real shards required to reconstruct the original object."],
      ["Why use combinations for C?", "Because the attacker does not know which accessible shards are the correct real shards. Combination counts possible selections."],
      ["Why use factorial for F?", "Because even if the attacker has real shards, the attacker still needs the correct order. The number of possible orders grows factorially."],
      ["What if the panel says the formulas are theoretical?", "Acknowledge that the formulas estimate search difficulty. Then explain that they are paired with controlled simulation outcomes, so the study combines theoretical work factor with practical attack attempts."],
    ]
  },
  {
    id: "possible-holes",
    title: "Possible Holes in the Study and How to Handle Them During Defense",
    kicker: "Defense Risk Management",
    summary: "These are likely panel questions or weaknesses. The goal is not to hide them, but to answer them correctly.",
    defense: "Every study has limitations. Strong defense means acknowledging limitations, explaining why they are outside scope or controlled by design, and proposing future work without weakening the current contribution.",
    details: `
      <div class="grid-2">
        <div class="hole-card"><h3>Hole 1: Client-side map is a single point of failure</h3><p><strong>Panel concern:</strong> If the reconstruction metadata is stolen or lost, the system fails.</p><p><strong>How to answer:</strong> Correct. This is explicitly delimited. Our study focuses on storage-node compromise, not client compromise. We reduce node-side exposure by keeping metadata local. Future work can add secure backup, threshold secret sharing, hardware-backed key storage, or encrypted cloud backup of metadata.</p></div>
        <div class="hole-card"><h3>Hole 2: Four nodes may be too small</h3><p><strong>Panel concern:</strong> Results may not generalize to large systems.</p><p><strong>How to answer:</strong> The four-node setup is prototype-level and selected for controlled evaluation. It is enough to demonstrate one-node and multi-node compromise behavior. Future work can test more nodes, larger files, and real cloud/edge deployments.</p></div>
        <div class="hole-card"><h3>Hole 3: Shuffling and dummy shards may add overhead</h3><p><strong>Panel concern:</strong> Security may reduce performance.</p><p><strong>How to answer:</strong> Yes, this is a deliberate security-performance trade-off. The study measures security improvement, not maximum throughput. Future work can optimize dummy shard ratio, adaptive sharding, compression, and parallel encryption.</p></div>
        <div class="hole-card"><h3>Hole 4: Adversary model excludes full compromise</h3><p><strong>Panel concern:</strong> If all nodes or the client are compromised, the system may fail.</p><p><strong>How to answer:</strong> Correct. No realistic system can remain secure if all trust anchors are compromised. The study specifically evaluates bounded partial node compromise, which is a practical and measurable threat model.</p></div>
        <div class="hole-card"><h3>Hole 5: Encryption library security is assumed</h3><p><strong>Panel concern:</strong> What if the encryption implementation is flawed?</p><p><strong>How to answer:</strong> The study uses existing cryptographic libraries instead of inventing new algorithms. This is a sound engineering decision. The cryptographic implementation itself is outside scope, but future work can include formal cryptographic review and key-management hardening.</p></div>
        <div class="hole-card"><h3>Hole 6: Metrics may not prove real-world security alone</h3><p><strong>Panel concern:</strong> C, F, BFRT, and S are mathematical estimates.</p><p><strong>How to answer:</strong> The metrics do not claim absolute security. They quantify reconstruction difficulty under the defined model and are combined with controlled attack simulations. The conclusion should be “increased resistance,” not “complete security.”</p></div>
        <div class="hole-card"><h3>Hole 7: Request approval in Design 3 depends on uploader availability</h3><p><strong>Panel concern:</strong> If uploader is offline, access may fail.</p><p><strong>How to answer:</strong> Yes, Design 3 favors confidentiality control over availability. Future work can explore secure delegated reconstruction using threshold access, encrypted escrow, or multi-party authorization.</p></div>
        <div class="hole-card"><h3>Hole 8: Network-level attacks are not fully covered</h3><p><strong>Panel concern:</strong> DDoS, traffic analysis, and physical sabotage are excluded.</p><p><strong>How to answer:</strong> Those attacks are valid but outside the confidentiality-focused scope. The study uses WebRTC and STUN/TURN for WAN connectivity, but does not claim full network security coverage.</p></div>
      </div>
    `,
    qa: [
      ["What is the safest sentence when challenged about a limitation?", "“That is a valid limitation, and it is included in our delimitations. Our study focuses on bounded node compromise, so we avoid overclaiming and recommend that issue for future work.”"],
      ["What should I avoid saying?", "Avoid saying the system is impossible to break, enterprise-ready, or fully protected against all attacks. Say it increases resistance under defined assumptions."],
      ["How can I turn a weakness into a strength?", "Explain that clear delimitations make the study more scientifically valid because the evaluation is controlled, repeatable, and aligned with the research questions."],
      ["What if the panel asks for improvement?", "Mention secure metadata backup, larger-scale testing, adaptive dummy shard ratio, stronger key management, integrity verification, audit logs, performance benchmarking, and broader threat models."],
    ]
  },
  {
    id: "defense-qa-bank",
    title: "Extra Defense Q&A Bank",
    kicker: "Practice Section",
    summary: "Use these answers as rehearsed talking points.",
    defense: "Answer confidently, but keep your claims bounded. Use the phrase “within our defined adversary model” whenever discussing security conclusions.",
    details: `
      <div class="grid-2">
        <div class="card"><h3>One-Minute Explanation</h3><p>“Our system protects files in a distributed environment by processing the file on the client side before storage. It splits the file into shards, adds dummy shards, shuffles them, encrypts each shard, and distributes them across multiple nodes. If a node is compromised, the attacker gets only incomplete, encrypted, and disordered shards. We then evaluate the added resistance using controlled simulations and metrics such as C, F, BFRT, and S.”</p></div>
        <div class="card"><h3>Best Closing Statement</h3><p>“The value of our study is not that it eliminates every possible attack, but that it demonstrates a measurable increase in reconstruction resistance when basic distributed storage is strengthened with client-side obfuscation and per-shard encryption.”</p></div>
      </div>
    `,
    qa: [
      ["Why is sharding alone insufficient?", "Because sharding only divides data. If attackers collect enough real shards and infer their order, they may reconstruct meaningful data. Your proposed design adds dummy shards, shuffling, encryption, and local metadata to make reconstruction harder."],
      ["Why call it object storage?", "Because the system treats files as discrete objects that can be processed, identified, stored, retrieved, and reconstructed using metadata."],
      ["What is the role of metadata?", "Metadata stores shard identifiers, locations, original order, dummy/real indicators, and encryption references. It is essential for legitimate reconstruction, so it must be protected."],
      ["What is your baseline?", "The baseline is a simpler distributed storage configuration that shards and distributes objects but does not include the proposed obfuscation and per-shard encryption mechanisms."],
      ["What result do you expect?", "The proposed system should produce higher combinatorial complexity, higher reconstruction feasibility difficulty, longer brute-force reconstruction time, and lower probability of successful unauthorized reconstruction compared with baseline."],
      ["What is your study not claiming?", "It does not claim enterprise readiness, perfect security, new cryptographic algorithms, protection from client compromise, or complete defense against all network-level attacks."],
    ]
  }
];

function renderSections() {
  const nav = document.getElementById("navPanel");
  const content = document.getElementById("contentSections");
  nav.innerHTML = sections.map(section => `<a class="nav-chip" href="#${section.id}">${section.title.replace("Chapter 3 Focus: ", "").replace("Chapter 1: ", "")}</a>`).join("");
  content.innerHTML = sections.map(section => `
    <article id="${section.id}" class="defense-section" data-search="${escapeAttr([section.title, section.kicker, section.summary, section.defense, stripHtml(section.details), section.qa.flat().join(' ')].join(' ').toLowerCase())}">
      <div class="section-heading">
        <p class="eyebrow">${section.kicker}</p>
        <h2>${section.title}</h2>
        <p>${section.summary}</p>
      </div>
      <div class="defense-line"><strong>Defense answer:</strong> ${section.defense}</div>
      <div class="details-content">${section.details}</div>
      <div class="qa-block">
        <h3>Questions and Answers</h3>
        ${section.qa.map(([q, a], index) => `
          <details ${index === 0 ? "open" : ""}>
            <summary>${q}</summary>
            <p>${a}</p>
          </details>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function stripHtml(input) {
  return String(input).replace(/<[^>]+>/g, " ");
}

function escapeAttr(input) {
  return String(input).replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function setupSearch() {
  const search = document.getElementById("sectionSearch");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll(".defense-section").forEach(section => {
      section.classList.toggle("hidden", query && !section.dataset.search.includes(query));
    });
  });
}

function factorialBig(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}

function combinationBig(n, r) {
  if (r < 0 || r > n) return 0n;
  r = Math.min(r, n - r);
  let numerator = 1n;
  let denominator = 1n;
  for (let i = 1; i <= r; i++) {
    numerator *= BigInt(n - r + i);
    denominator *= BigInt(i);
  }
  return numerator / denominator;
}

function formatBig(value) {
  const s = value.toString();
  if (s.length <= 18) return s;
  return `${s.slice(0, 6)}...${s.slice(-6)} (${s.length} digits)`;
}

function formatSeconds(seconds) {
  if (!Number.isFinite(seconds)) return "too large to represent as a normal JavaScript number";
  if (seconds < 60) return `${seconds.toFixed(4)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${minutes.toFixed(4)} minutes`;
  const hours = minutes / 60;
  if (hours < 24) return `${hours.toFixed(4)} hours`;
  const days = hours / 24;
  if (days < 365) return `${days.toFixed(4)} days`;
  return `${(days / 365).toExponential(4)} years`;
}

function setupCalculator() {
  const form = document.getElementById("metricForm");
  const output = document.getElementById("calcOutput");

  const calculate = () => {
    const t = Number(document.getElementById("calcT").value);
    const r = Number(document.getElementById("calcR").value);
    const rate = Number(document.getElementById("calcRate").value);
    if (!Number.isInteger(t) || !Number.isInteger(r) || !Number.isFinite(rate) || t < 1 || r < 1 || r > t || rate <= 0) {
      output.textContent = "Please enter valid values: t >= r >= 1 and R > 0.";
      return;
    }
    const C = combinationBig(t, r);
    const F = factorialBig(r);
    const N = C * F;
    const approxN = Number(N);
    const bfrt = approxN / rate;
    const S = Math.pow(0.5, r);
    const enhanced = bfrt / S;
    output.textContent = [
      `C = combinations(t, r) = ${formatBig(C)}`,
      `F = r! = ${formatBig(F)}`,
      `N = C x F = ${formatBig(N)}`,
      `BFRT = N / R = ${formatSeconds(bfrt)}`,
      `S = 0.5^r = ${S.toExponential(4)}`,
      `Enhanced BFRT estimate = BFRT / S = ${formatSeconds(enhanced)}`,
      "",
      "Defense interpretation:",
      "As t and r increase, the attacker faces more combinations and orderings. Dummy shards increase t, shuffling increases ordering uncertainty, and per-shard encryption lowers the chance of successful unauthorized reconstruction."
    ].join("\n");
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    calculate();
  });
  calculate();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[character]));
}

function markdownToHtml(markdown) {
  let html = escapeHtml(markdown);

  // Basic Markdown rendering for Gemini answers.
  html = html.replace(/^###\s+(.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^##\s+(.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^#\s+(.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/^\s*[-•]\s+(.+)$/gm, "<div class=\"md-list-item\">• $1</div>");
  html = html.replace(/^\s*(\d+)\.\s+(.+)$/gm, "<div class=\"md-list-item\">$1. $2</div>");
  html = html.replace(/\n{2,}/g, "<br><br>");
  html = html.replace(/\n/g, "<br>");

  return html;
}

function addMessage(text, role) {
  const box = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = `${role === "user" ? "user-message" : "bot-message"} message`;
  if (role === "bot") {
    div.classList.add("markdown-answer");
    div.innerHTML = markdownToHtml(text);
  } else {
    div.textContent = text;
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

async function checkBackend() {
  const status = document.getElementById("backendStatus");
  status.textContent = "Checking...";
  status.className = "status-pill";
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    if (data.ok && data.pdf_loaded) {
      status.className = "status-pill ok";
      status.textContent = `Connected | PDF loaded | ${data.chunks} chunks | Gemini ${data.gemini_enabled ? "enabled" : "needs API key"}`;
    } else {
      status.className = "status-pill bad";
      status.textContent = `Backend reached but PDF issue: ${data.pdf_load_error || "unknown"}`;
    }
  } catch (error) {
    status.className = "status-pill bad";
    status.textContent = "Backend not reached. Start it with: npm start";
  }
}

function setupChat() {
  document.getElementById("checkBackend").addEventListener("click", checkBackend);
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) return;
    addMessage(message, "user");
    input.value = "";
    addMessage("Thinking through the thesis PDF...", "bot");
    const lastBot = document.querySelector("#chatMessages .bot-message:last-child");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || data.error || "Request failed");
      lastBot.innerHTML = markdownToHtml(data.answer);
    } catch (error) {
      lastBot.textContent = `The frontend reached the chat function, but the request failed: ${error.message}\n\nMake sure the backend is running with npm start. For Gemini responses, add GEMINI_API_KEY to .env.`;
    }
  });
}

function setupPrint() {
  document.getElementById("printBtn").addEventListener("click", () => window.print());
}

renderSections();
setupSearch();
setupCalculator();
setupChat();
setupPrint();
checkBackend();
