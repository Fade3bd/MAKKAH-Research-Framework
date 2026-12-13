import FleetArchiveLayout20261203
import FleetDriveLocal
import Mathlib.Data.Nat.ModEq

namespace Makkah.FleetArchive20261203
open FleetCoverage
set_option autoImplicit false
set_option maxRecDepth 8192
set_option maxHeartbeats 1500000

def gpt3374 : Checkpoint :=
  ⟨3374, 2000313563,
   "4e08a0eb5ada6445f4ae0cd74281041745bd75f2d7dad83470453332f6b50aee",
   "d19648e31e8a670703e18eec26c449f5e95ed45e82fb1d0542ad7ba52e69b8f7"⟩

def gpt4595 : Checkpoint :=
  ⟨4595, 2500434558,
   "8c759bf36bc71596f36e729e84e1265214a46a0dd424ef657f6d5f511963dc69",
   "0b0088385144e3ec77f2a6fe21bf923e995c0b0167540d1ff8b0425fdfb92229"⟩

def gpt5816 : Checkpoint :=
  ⟨5816, 3000555703,
   "64f60167240a0d6b3cf7f7962b0b79241dcc9f80eb281e26264bbae84123e371",
   "b98d16c0fe4f2c4d9003e62c575610b6faba37e6dc289f17549f319efcebad0d"⟩

-- Parent hashes copied from the first child manifest of each round range.
def first : Link :=
  ⟨gpt3374, gpt4595, 3375,
   "4e08a0eb5ada6445f4ae0cd74281041745bd75f2d7dad83470453332f6b50aee",
   "d19648e31e8a670703e18eec26c449f5e95ed45e82fb1d0542ad7ba52e69b8f7", 500120995⟩

def second : Link :=
  ⟨gpt4595, gpt5816, 4596,
   "8c759bf36bc71596f36e729e84e1265214a46a0dd424ef657f6d5f511963dc69",
   "0b0088385144e3ec77f2a6fe21bf923e995c0b0167540d1ff8b0425fdfb92229", 500121145⟩

theorem archived_layout_valid : validFrom 64000000000 0 layout := by decide

theorem archived_coverage_counts :
    credit (· == 0) layout = gpt3374.blocks ∧
    credit (fun n => decide (n ≤ 1)) layout = gpt4595.blocks ∧
    credit (fun n => decide (n ≤ 2)) layout = gpt5816.blocks ∧
    credit (· == 1) layout = first.added ∧ credit (· == 2) layout = second.added := by decide

theorem archived_coverage_disjoint {s t : Segment} {i : Nat}
    (hs : s ∈ layout) (ht : t ∈ layout) (eras : s.era ≠ t.era)
    (covered : covers s i) : ¬ covers t i :=
  different_runs_disjoint archived_layout_valid hs ht eras covered

theorem archived_checkpoint_links : first.valid ∧ second.valid := by decide

theorem archived_resume :
    gpt5816.blocks = gpt3374.blocks + (first.added + second.added) ∧
    second.firstRound = gpt4595.round + 1 ∧ gpt5816.round + 1 = 5817 := by
  have h := linked_runs_add first second archived_checkpoint_links.1 archived_checkpoint_links.2 rfl
  exact ⟨h.1, h.2.1, rfl⟩

theorem archived_positions_both_orders :
    2 * 1000 * gpt4595.blocks = 5000869116000 ∧
    2 * 1000 * gpt5816.blocks = 6001111406000 ∧
    2 * 1000 * first.added = 1000241990000 ∧
    2 * 1000 * second.added = 1000242290000 := by decide

-- The original generator's affine map on ordinary IDs. The constants were
-- read from the frozen source configuration. Center IDs use a separate namespace.
def modulus : Nat := 63872000000000
def multiplier : Nat := 58504236664131
def intercept : Nat := 54990033073147
def multiplierInverse : Nat := 29431412305771
def shuffledId (i : Nat) : Nat := (multiplier * i + intercept) % modulus

theorem affine_inverse_factor : multiplierInverse * multiplier ≡ 1 [MOD modulus] := by decide

theorem shuffled_id_injective {i j : Nat} (hi : i < modulus) (hj : j < modulus)
    (h : shuffledId i = shuffledId j) : i = j := by
  have h₁ : multiplier * i + intercept ≡ multiplier * j + intercept [MOD modulus] := h
  have h₂ := (Nat.ModEq.add_right_cancel' intercept h₁).mul_left multiplierInverse
  have factor (k : Nat) : multiplierInverse * (multiplier * k) ≡ k [MOD modulus] := by
    simpa [Nat.mul_assoc] using affine_inverse_factor.mul_right k
  have h₃ := (factor i).symm.trans (h₂.trans (factor j))
  simpa only [Nat.ModEq, Nat.mod_eq_of_lt hi, Nat.mod_eq_of_lt hj] using h₃

theorem ordinary_id_partition {a b x y : Nat} (hx : x < 998) (hy : y < 998)
    (h : 998 * a + x = 998 * b + y) : a = b ∧ x = y := by omega

#print axioms archived_layout_valid
#print axioms archived_coverage_counts
#print axioms archived_coverage_disjoint
#print axioms archived_checkpoint_links
#print axioms archived_resume
#print axioms archived_positions_both_orders
#print axioms affine_inverse_factor
#print axioms shuffled_id_injective
#print axioms ordinary_id_partition
end Makkah.FleetArchive20261203
