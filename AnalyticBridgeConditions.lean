import ZetaZeroEquivalence
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv
import Mathlib.Tactic.FunProp

/- Exact implications for the analytic 4 Dec proposal. In particular no
   hypothesis asserting the required positivity is discharged for xi here. -/
namespace Makkah.AnalyticBridgeConditions
open Complex
open scoped BigOperators
open Makkah.Round06.ZetaZeroEquivalence Makkah.Round06.DecimalDirichlet
set_option autoImplicit false

noncomputable def weightAt (f : ℂ → ℂ) (z : ℂ) : ℝ :=
  (deriv f z * star (f z)).re

theorem zero_implies_zero_weight (f : ℂ → ℂ) {z : ℂ} (h : f z = 0) :
    weightAt f z = 0 := by simp [weightAt,h]

theorem reflected_modulus (f : ℂ → ℂ) (s : ℂ)
    (reflection : f (1 - star s) = f (star s))
    (conjugation : f (star s) = star (f s)) :
    ‖f (1 - star s)‖ = ‖f s‖ := by
  rw [reflection, conjugation]
  exact Complex.norm_conj _

theorem right_weight_localizes_in_strip {b : Nat} (hb : 2 ≤ b)
    (rightWeight : ∀ s, CriticalStrip s → 1/2 < s.re → 0 < weightAt (decimalXi b) s)
    {s : ℂ} (hs : CriticalStrip s) (zero : decimalXi b s = 0) : s.re = 1/2 := by
  by_contra h
  rcases lt_or_gt_of_ne h with hleft | hright
  · have hs' : CriticalStrip (1-s) := by
      constructor <;> simp only [sub_re,one_re] <;> linarith [hs.1,hs.2]
    have hr : 1/2 < (1-s).re := by simp only [sub_re,one_re]; linarith
    have hz : decimalXi b (1-s) = 0 := (decimal_xi_functional_symmetry b hb s hs).trans zero
    exact (ne_of_gt (rightWeight (1-s) hs' hr)) (zero_implies_zero_weight _ hz)
  · exact (ne_of_gt (rightWeight s hs hright)) (zero_implies_zero_weight _ zero)

theorem decimal_xi_zero_iff_zeta {b : Nat} (hb : 2 ≤ b) {s : ℂ} (hs : CriticalStrip s) :
    decimalXi b s = 0 ↔ riemannZeta s = 0 := by
  have h0 : s ≠ 0 := by
    intro h
    have hr := congrArg Complex.re h
    simp at hr
    linarith [hs.1]
  have h1 := critical_ne_one s hs
  have hn : (s*(s-1)/2) ≠ 0 := div_ne_zero (mul_ne_zero h0 (sub_ne_zero.mpr h1)) (by norm_num)
  rw [decimal_xi_correct_factors b hb s hs, ← gamma_zeta_equals_completed s hs]
  simp [mul_eq_zero, hn, Gammaℝ_ne_zero_of_re_pos hs.1]

theorem right_weight_condition_implies_zeta_localization {b : Nat} (hb : 2 ≤ b)
    (rightWeight : ∀ s, CriticalStrip s → 1/2 < s.re → 0 < weightAt (decimalXi b) s)
    {s : ℂ} (hs : CriticalStrip s) (zero : riemannZeta s = 0) : s.re = 1/2 :=
  right_weight_localizes_in_strip hb rightWeight hs ((decimal_xi_zero_iff_zeta hb hs).mpr zero)

theorem weight_div_norm_sq_is_log_derivative (f : ℂ → ℂ) (s : ℂ) :
    weightAt f s / normSq (f s) = (deriv f s / f s).re := by
  rw [Complex.div_re]
  simp [weightAt, Complex.mul_re, add_div]

theorem reciprocal_has_positive_real_part {z : ℂ} (h : 0 < z.re) : 0 < z⁻¹.re := by
  have nz : z ≠ 0 := by intro hz; simp [hz] at h
  rw [Complex.inv_re]
  exact div_pos h (Complex.normSq_pos.mpr nz)

theorem reflected_pair_positive {z : ℂ} (h : 0 < z.re) (g : ℝ) :
    0 < ((z - (g : ℂ)*I)⁻¹ + (z + (g : ℂ)*I)⁻¹).re := by
  rw [Complex.add_re]
  refine add_pos (reciprocal_has_positive_real_part ?_) (reciprocal_has_positive_real_part ?_)
  · simpa [Complex.sub_re,Complex.mul_re] using h
  · simpa [Complex.add_re,Complex.mul_re] using h

noncomputable def gaussianControl (z : ℂ) : ℂ :=
  exp (z^2/2) * (cosh (1/4) + cosh z)

theorem gaussian_control_entire : Differentiable ℂ gaussianControl := by
  unfold gaussianControl
  fun_prop

theorem gaussian_control_even (z : ℂ) : gaussianControl (-z) = gaussianControl z := by
  simp [gaussianControl,Complex.cosh_neg,neg_sq]

theorem gaussian_control_has_off_axis_zero :
    ∃ z : ℂ, z.re = 1/4 ∧ gaussianControl z = 0 := by
  let z : ℂ := 1/4 + (Real.pi : ℂ)*I
  have hcos : cos (Real.pi : ℂ) = -1 := by rw [← Complex.ofReal_cos, Real.cos_pi]; norm_num
  have hsin : sin (Real.pi : ℂ) = 0 := by rw [← Complex.ofReal_sin, Real.sin_pi]; norm_num
  refine ⟨z, ?_, ?_⟩
  · simp [z,Complex.mul_re,Complex.div_re,Complex.normSq_apply] <;> norm_num
  · unfold gaussianControl
    rw [show cosh z = -cosh (1/4) by
      simp [z,Complex.cosh_add,Complex.cosh_mul_I,Complex.sinh_mul_I,hcos,hsin]]
    simp

theorem finite_abel_variation_bound (A f : Nat → ℂ) (N : Nat) (B : ℝ)
    (start : A 0 = 0) (finish : A N = 0)
    (boundedPartial : ∀ n ∈ Finset.range N, ‖A n‖ ≤ B) :
    ‖∑ n ∈ Finset.range N, (A (n+1)-A n)*f (n+1)‖ ≤
      B * ∑ n ∈ Finset.range N, ‖f n-f (n+1)‖ := by
  rw [finite_abel_identity, start, finish, zero_mul, zero_mul, sub_self, zero_add]
  calc
    _ ≤ ∑ n ∈ Finset.range N, ‖A n*(f n-f (n+1))‖ := norm_sum_le _ _
    _ ≤ _ := by
      rw [Finset.mul_sum]
      exact Finset.sum_le_sum (fun n hn => by
        rw [norm_mul]
        exact mul_le_mul_of_nonneg_right (boundedPartial n hn) (norm_nonneg _))

theorem aligned_decimal_variation_bound (b M N : Nat) (hb : 2 ≤ b) (f : Nat → ℂ)
    (start : M % b = 0) (finish : (M+N) % b = 0) :
    ‖∑ n ∈ Finset.range N, (coefficient b (M+n+1) : ℂ)*f (M+n+1)‖ ≤
      ((b : ℝ)-1) * ∑ n ∈ Finset.range N, ‖f (M+n)-f (M+n+1)‖ := by
  let A (n : Nat) : ℂ := (((M+n) % b : Nat) : ℂ)
  have step (n : Nat) : (coefficient b (M+n+1) : ℂ) = A (n+1)-A n := by
    have h := coefficient_is_remainder_difference b (M+n) hb
    have hc : (coefficient b (M+n+1) : ℂ) =
        ((((M+n+1)%b : Nat) : ℂ) - (((M+n)%b : Nat) : ℂ)) := by exact_mod_cast h
    simpa [A,Nat.add_assoc] using hc
  simp_rw [step]
  apply finite_abel_variation_bound A (fun n => f (M+n)) N ((b : ℝ)-1)
  · simp [A,start]
  · simp [A,finish]
  · intro n _
    have hb' : (0 : Nat) < b := by omega
    have hn : (M+n) % b + 1 ≤ b := Nat.mod_lt _ hb'
    have hr : (((M+n)%b : Nat) : ℝ)+1 ≤ (b : ℝ) := by exact_mod_cast hn
    simpa [A] using (le_sub_iff_add_le.mpr hr)
end Makkah.AnalyticBridgeConditions
