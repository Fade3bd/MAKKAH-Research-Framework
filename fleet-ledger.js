const FLEET_LEDGER = {
  "scope": "Counts tagged positions across the original and permuted orderings. Verified crossings use a preceding and a first qualifying checkpoint in the audited interval. The 1T row reports the audit anchor, and the 8T row reports the audited end seal.",
  "archiveHashes": {
    "GPT5816": "d5d7700e93ba8f96bc4e4abe694493d840315a1a461e8343a1e81d4d772a67a3",
    "GPT7037": "efe6f9f0939dd7e7f369f1be1f26b0f76e804b69f493e7eb54216fd6ef8e3af2",
    "GPT8258": "0c36b3331af25247f7a2a86c30599f2a8669c29178b9663b9178f923ae04dc04"
  },
  "resumesAt": 8259,
  "auditedStages": 7651,
  "milestones": [
    {
      "threshold": 1000000000000,
      "status": "already_above_at_anchor",
      "round": 607,
      "positions": 1733901580000,
      "sha256": "7c4d413fafb1a7fd9db23df33b05374b203a2ed32225b4d38b5b7ae9f8c4148e"
    },
    {
      "threshold": 2000000000000,
      "status": "verified_crossing",
      "round": 932,
      "positions": 2000141580000,
      "sha256": "30b0c3274746a556072adce474839f80a8c0cc1ab36f2d759410ff5ac7101a96",
      "prior": {
        "round": 931,
        "positions": 1999322380000,
        "sha256": "2fdb48d19c488b14dc19e7afb40085afef19ae2b103b95a1c46732b70b1bfadd"
      }
    },
    {
      "threshold": 3000000000000,
      "status": "verified_crossing",
      "round": 2153,
      "positions": 3000384724000,
      "sha256": "6098915fe57daea482fc055baba76f8ceb5974aff8cdc8a1d41bb93f6cdf57ef",
      "prior": {
        "round": 2152,
        "positions": 2999565524000,
        "sha256": "6a4623aa47e3ee1e88cbf2bf1621bee9a39f7311358148cacf8ff3b70b300958"
      }
    },
    {
      "threshold": 4000000000000,
      "status": "verified_crossing",
      "round": 3374,
      "positions": 4000627126000,
      "sha256": "4e08a0eb5ada6445f4ae0cd74281041745bd75f2d7dad83470453332f6b50aee",
      "prior": {
        "round": 3373,
        "positions": 3999807926000,
        "sha256": "8ef009acce93ceb3a3bab55f8c1e90cadeb84362853188f2afea503e13c5a0d0"
      }
    },
    {
      "threshold": 5000000000000,
      "status": "verified_crossing",
      "round": 4594,
      "positions": 5000049916000,
      "sha256": "e9f596400cd6ec86904c020a6a6a6dc29ac4e28070c5717aa3aae0045ea9a7f4",
      "prior": {
        "round": 4593,
        "positions": 4999230716000,
        "sha256": "839f6e82ae7561c2059bc06dd1cb617e18d99afed4e605882bafc6e10b0489cd"
      }
    },
    {
      "threshold": 6000000000000,
      "status": "verified_crossing",
      "round": 5815,
      "positions": 6000292206000,
      "sha256": "efe65ca194a324b373be5715ede4d8211df18a84432632e515464ab4b6872285",
      "prior": {
        "round": 5814,
        "positions": 5999473006000,
        "sha256": "2cb320e54320115d85904b870f1a3b11a44b0e39f9c174fa92aa13efb0ac5b94"
      }
    },
    {
      "threshold": 7000000000000,
      "status": "verified_crossing",
      "round": 7036,
      "positions": 7000535042000,
      "sha256": "7aac782888fcfc957574680cb06af8db52bb88c894e8440d9a5741e4446d6c64",
      "prior": {
        "round": 7035,
        "positions": 6999715842000,
        "sha256": "b767d328dacc7b8e248a4229ab6671d1f4903a23164046d24f0caa19bf98892b"
      }
    },
    {
      "threshold": 8000000000000,
      "status": "audited_endpoint",
      "round": 8258,
      "positions": 8001596314000,
      "sha256": "c92a37d7c47db74ec5f7180c3b747d165429a0cf3fcf926592ecc01b60ef0d7c"
    }
  ],
  "runs": [
    {
      "round": 4595,
      "start": 3374,
      "balance": 5000869116000,
      "newPositions": 1000241990000,
      "blocks": 500120995,
      "workers": 9,
      "cars": 100,
      "stages": 1221,
      "seconds": 2347.653063433,
      "transitions": 2002484476022,
      "sample": 9768,
      "endpointSha": "8c759bf36bc71596f36e729e84e1265214a46a0dd424ef657f6d5f511963dc69"
    },
    {
      "round": 5816,
      "start": 4595,
      "balance": 6001111406000,
      "newPositions": 1000242290000,
      "blocks": 500121145,
      "workers": 7,
      "cars": 100,
      "stages": 1221,
      "seconds": 2662.633346307,
      "transitions": 2002485075842,
      "sample": 9768,
      "endpointSha": "64f60167240a0d6b3cf7f7962b0b79241dcc9f80eb281e26264bbae84123e371"
    },
    {
      "round": 7037,
      "start": 5816,
      "balance": 7001354242000,
      "newPositions": 1000242836000,
      "blocks": 500121418,
      "workers": 7,
      "stages": 1221,
      "seconds": 2401.678654024,
      "transitions": 2002486119924,
      "sample": 9768,
      "endpointSha": "177709756df1139ebe405fa52820cf3fedb8799ce38cb1a60e9c095d8287f180"
    },
    {
      "round": 8258,
      "start": 7037,
      "balance": 8001596314000,
      "newPositions": 1000242072000,
      "blocks": 500121036,
      "workers": 8,
      "stages": 1221,
      "seconds": 2143.683988596,
      "transitions": 2002484679540,
      "sample": 9768,
      "endpointSha": "c92a37d7c47db74ec5f7180c3b747d165429a0cf3fcf926592ecc01b60ef0d7c"
    }
  ]
};
