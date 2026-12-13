import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.Order.Field.Basic
import Mathlib.Data.Finset.Max
import Mathlib.Data.Rat.Defs
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Ring

/- The weighted reference-point model from the 4 Dec independent bridges. -/
namespace Makkah.WeightedCenter
open scoped BigOperators
set_option autoImplicit false

def total {ι : Type} [Fintype ι] (w : ι → ℚ) : ℚ := ∑ i, w i
def moment {ι : Type} [Fintype ι] (x w : ι → ℚ) (c : ℚ) : ℚ :=
  ∑ i, (x i - c) * w i

theorem moment_formula {ι : Type} [Fintype ι] (x w : ι → ℚ) (c : ℚ) :
    moment x w c = (∑ i, x i * w i) - c * total w := by
  simp only [moment,total,sub_mul,Finset.sum_sub_distrib,Finset.mul_sum]

theorem recenter_signed_moment {ι : Type} [Fintype ι] (x w : ι → ℚ) (old new : ℚ) :
    moment x w new = moment x w old + (old-new) * total w := by
  rw [moment_formula, moment_formula]
  ring

theorem translation_preserves_moment {ι : Type} [Fintype ι] (x w : ι → ℚ) (c offset : ℚ) :
    moment (fun i => x i + offset) w (c+offset) = moment x w c := by
  unfold moment
  apply Finset.sum_congr rfl
  intro i _
  ring

theorem nonzero_total_has_unique_center {ι : Type} [Fintype ι] (x w : ι → ℚ)
    (h : total w ≠ 0) :
    ∃! c, moment x w c = 0 := by
  use (∑ i, x i * w i) / total w
  constructor
  · change moment x w ((∑ i, x i * w i) / total w) = 0
    rw [moment_formula, div_mul_cancel₀ _ h, sub_self]
  · intro y hy
    change moment x w y = 0 at hy
    rw [moment_formula, sub_eq_zero] at hy
    exact (eq_div_iff h).mpr hy.symm

theorem zero_total_moment_independent {ι : Type} [Fintype ι] (x w : ι → ℚ) (a b : ℚ)
    (h : total w = 0) : moment x w a = moment x w b := by
  rw [recenter_signed_moment x w b a, h, mul_zero, add_zero]

theorem minimum_on_nonempty_candidates {ι : Type} [Fintype ι] (x w : ι → ℚ)
    (centers : Finset ℚ) (nonempty : centers.Nonempty) :
    ∃ c ∈ centers, ∀ b ∈ centers, |moment x w c| ≤ |moment x w b| :=
  Finset.exists_min_image centers (fun c => |moment x w c|) nonempty

theorem zero_sum_and_moment_allow_residuals :
    ∃ (x r : Fin 3 → ℚ), total r = 0 ∧ moment x r 0 = 0 ∧ r 0 ≠ 0 := by
  let r (i : Fin 3) : ℚ := if i.val = 1 then -2 else 1
  refine ⟨fun i => (i.val : ℚ), r, ?_⟩
  norm_num [total,moment,r,Fin.sum_univ_succ]

def coordinate (size p : ℚ) : ℚ := (p-1/2)/size

theorem reflected_coordinate (size p : ℚ) (h : size ≠ 0) :
    coordinate size (size+1-p) = 1 - coordinate size p := by
  unfold coordinate
  field_simp
  <;> ring

theorem any_even_slot_dist_at_least (n : Nat) (p : Int) (hn : 0 < n) :
    1/(4*(n : ℚ)) ≤ |coordinate (2*(n : ℚ)) p - 1/2| := by
  have hnr : (0 : ℚ) < n := by exact_mod_cast hn
  have he : (1 : Int) ≤ |2*p - (2*(n : Int)+1)| := by
    rw [le_abs]
    omega
  have ht : (1 : ℚ) ≤ |2*(p : ℚ) - (2*(n : ℚ)+1)| := by exact_mod_cast he
  have hm : 0 < 4*(n : ℚ) := by positivity
  have eq : coordinate (2*(n : ℚ)) p - 1/2 =
      (2*(p : ℚ) - (2*(n : ℚ)+1))/(4*(n : ℚ)) := by
    unfold coordinate
    field_simp
    <;> ring
  rw [eq,abs_div,abs_of_pos hm]
  exact div_le_div_of_nonneg_right ht hm.le

theorem even_middle_attains_distance (n : Nat) (hn : 0 < n) :
    |coordinate (2*(n : ℚ)) (n : ℚ) - 1/2| = 1/(4*(n : ℚ)) := by
  have hnr : (0 : ℚ) < n := by exact_mod_cast hn
  have hm : 0 < 4*(n : ℚ) := by positivity
  have eq : coordinate (2*(n : ℚ)) (n : ℚ) - 1/2 = -(1/(4*(n : ℚ))) := by
    unfold coordinate
    field_simp
    <;> ring
  rw [eq,abs_neg,abs_of_nonneg (div_nonneg (by norm_num) hm.le)]

theorem odd_middle_attains_half (n : Nat) :
    coordinate (2*(n : ℚ)+1) ((n : ℚ)+1) = 1/2 := by
  have h : (0 : ℚ) < 2*(n : ℚ)+1 := by positivity
  unfold coordinate
  field_simp
  <;> ring
end Makkah.WeightedCenter
