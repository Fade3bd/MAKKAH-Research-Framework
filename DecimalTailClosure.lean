import Mathlib.Data.Nat.Prime.Defs
import Mathlib.Algebra.BigOperators.Group.List.Lemmas
import DecimalUnit
import EuclidTail

namespace Makkah.DecimalTailClosure
set_option autoImplicit false

theorem gcd_add_tail (p k : Nat) : Nat.gcd p (p + k) = Nat.gcd p k := by
  simpa only [Nat.add_comm] using Nat.gcd_add_self_right p k

theorem digit_cut (k n : Nat) :
    n % 10^k + 10^k * (n / 10^k) = n ∧ n % 10^k < 10^k := by
  exact ⟨Nat.mod_add_div n _, Nat.mod_lt _ (Nat.pow_pos (by decide))⟩

theorem cut_recovers_parts {n base q r : Nat} (hb : 0 < base) (hr : r < base)
    (h : n = r + base * q) : n % base = r ∧ n / base = q := by
  subst n
  rw [Nat.add_mul_mod_self_left, Nat.mod_eq_of_lt hr, Nat.add_mul_div_left _ _ hb,
    Nat.div_eq_of_lt hr, Nat.zero_add]
  exact ⟨rfl, rfl⟩

theorem decimal_complement_carries {k x : Nat} (hx : x ≤ 10^k) :
    (x + (10^k - x)) % 10^k = 0 ∧ (x + (10^k - x)) / 10^k = 1 := by
  apply cut_recovers_parts (Nat.pow_pos (by decide)) (Nat.pow_pos (by decide))
  rw [Nat.add_sub_of_le hx, Nat.mul_one, Nat.zero_add]

theorem decimal_increment_tail (p k : Nat) :
    (p+1) % 10^k = (p % 10^k + 1) % 10^k ∧
      (p+1) / 10^k = p / 10^k + (p % 10^k + 1) / 10^k := by
  have hp := (digit_cut k p).1
  have ht := (digit_cut k (p % 10^k + 1)).1
  have he : p+1 = (p % 10^k + 1) % 10^k +
      10^k * (p / 10^k + (p % 10^k + 1) / 10^k) := by
    calc
      p + 1 = (p % 10^k + 10^k * (p / 10^k)) + 1 := congrArg (· + 1) hp.symm
      _ = (p % 10^k + 1) + 10^k * (p / 10^k) := by ac_rfl
      _ = (p % 10^k + 1) % 10^k + 10^k * ((p % 10^k + 1) / 10^k) +
          10^k * (p / 10^k) := congrArg (· + 10^k * (p / 10^k)) ht.symm
      _ = _ := by rw [Nat.mul_add]; ac_rfl
  exact cut_recovers_parts (Nat.pow_pos (by decide)) (digit_cut _ _).2 he

theorem reverse_single_carry (digit incoming : Int) :
    Makkah.Round06.DecimalUnit.remainder (digit + incoming) +
      10 * Makkah.Round06.DecimalUnit.carry (digit + incoming) - incoming = digit := by
  rw [Makkah.Round06.DecimalUnit.decimal_reconstruction]
  omega

theorem positive_product_of_primes {ps : List Nat} (h : ∀ p ∈ ps, Nat.Prime p) :
    0 < ps.prod := by
  induction ps with
  | nil => decide
  | cons p ps ih =>
    exact Nat.mul_pos (h p (by simp)).pos (ih (fun q hq => h q (by simp [hq])))

theorem exists_prime_outside_list (ps : List Nat) (h : ∀ p ∈ ps, Nat.Prime p) :
    ∃ p, Nat.Prime p ∧ p ∣ ps.prod + 1 ∧ p ∉ ps := by
  have hp := positive_product_of_primes h
  obtain ⟨p, hprime, hdvd⟩ := Nat.exists_prime_and_dvd (n := ps.prod + 1) (by omega)
  refine ⟨p, hprime, hdvd, ?_⟩
  intro hmem
  exact Makkah.EuclidTail.prime_factor_is_new _ _ hprime hdvd (List.dvd_prod hmem)
end Makkah.DecimalTailClosure
