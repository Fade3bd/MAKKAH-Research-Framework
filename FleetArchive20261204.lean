import FleetArchive20261203

/- The endpoint values and SHA identifiers input to this proof are checked
   against sealed ZIP members by the read-only archive auditors. -/
namespace Makkah.FleetArchive20261204
open Makkah.FleetCoverage
set_option autoImplicit false

def gpt7037 : Checkpoint :=
  ⟨7037, 3500677121,
   "177709756df1139ebe405fa52820cf3fedb8799ce38cb1a60e9c095d8287f180",
   "b2fa3bf8513711a98b2a598592cf6402dba25ae6a577f3bd77caf9e07602cbc8"⟩

def gpt8258 : Checkpoint :=
  ⟨8258, 4000798157,
   "c92a37d7c47db74ec5f7180c3b747d165429a0cf3fcf926592ecc01b60ef0d7c",
   "6fcf38f88c6078693f4e4b2a0b049923360f65c296937b95c0d6df9c9b907fea"⟩

def gap : Link :=
  ⟨FleetArchive20261203.gpt5816, gpt7037, 5817,
   "64f60167240a0d6b3cf7f7962b0b79241dcc9f80eb281e26264bbae84123e371",
   "b98d16c0fe4f2c4d9003e62c575610b6faba37e6dc289f17549f319efcebad0d",
   500121418⟩

def nextLeg : Link :=
  ⟨gpt7037, gpt8258, 7038,
   "177709756df1139ebe405fa52820cf3fedb8799ce38cb1a60e9c095d8287f180",
   "b2fa3bf8513711a98b2a598592cf6402dba25ae6a577f3bd77caf9e07602cbc8",
   500121036⟩

theorem restored_checkpoint_links : gap.valid ∧ nextLeg.valid := by decide

theorem restored_chain_resume :
    gpt8258.blocks = FleetArchive20261203.gpt5816.blocks + (gap.added + nextLeg.added) ∧
    nextLeg.firstRound = gpt7037.round + 1 ∧ gpt8258.round + 1 = 8259 := by
  have h := linked_runs_add gap nextLeg restored_checkpoint_links.1 restored_checkpoint_links.2 rfl
  exact ⟨h.1, h.2.1, rfl⟩

theorem restored_positions_both_orders :
    2 * 1000 * gpt7037.blocks = 7001354242000 ∧
    2 * 1000 * gpt8258.blocks = 8001596314000 ∧
    2 * 1000 * gap.added = 1000242836000 ∧
    2 * 1000 * nextLeg.added = 1000242072000 ∧
    2 * 1000 * (gap.added + nextLeg.added) = 2000484908000 := by decide

#print axioms restored_checkpoint_links
#print axioms restored_chain_resume
#print axioms restored_positions_both_orders
end Makkah.FleetArchive20261204
