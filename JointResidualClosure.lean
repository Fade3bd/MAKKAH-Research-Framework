import Composition
import Mathlib.Algebra.BigOperators.Group.List.Lemmas

/- The 4 Dec independent bounded-inventory laboratory. Residuals are signed
   coordinates, and each step moves one coordinate toward zero. -/
namespace Makkah.JointResidualClosure
open Makkah.Composition
set_option autoImplicit false

abbrev State := Int × List Int

inductive Move (capacity : Int) : State → State → Prop where
  | release {q r : Int} {rs : List Int} (room : q < capacity) (positive : 0 < r) :
      Move capacity (q, r :: rs) (q + 1, (r - 1) :: rs)
  | supply {q r : Int} {rs : List Int} (stock : 0 < q) (negative : r < 0) :
      Move capacity (q, r :: rs) (q - 1, (r + 1) :: rs)
  | later {q q' r : Int} {rs rs' : List Int} :
      Move capacity (q, rs) (q', rs') → Move capacity (q, r :: rs) (q', r :: rs')

def total (s : State) : Int := s.1 + s.2.sum
def mass (rs : List Int) : Nat := (rs.map Int.natAbs).sum
def isClosed (rs : List Int) : Prop := ∀ r ∈ rs, r = 0
def boundedStock (capacity q : Int) : Prop := 0 ≤ q ∧ q ≤ capacity

theorem move_preserves_total {c : Int} {s t : State} (h : Move c s t) :
    total s = total t := by
  induction h with
  | release => simp [total]; omega
  | supply => simp [total]; omega
  | later _ ih => simp [total] at *; omega

theorem move_preserves_bounds {c : Int} {s t : State} (h : Move c s t)
    (hs : boundedStock c s.1) : boundedStock c t.1 := by
  induction h with
  | release => simp [boundedStock] at *; omega
  | supply => simp [boundedStock] at *; omega
  | later _ ih => exact ih hs

theorem move_decreases_mass {c : Int} {s t : State} (h : Move c s t) :
    mass s.2 = mass t.2 + 1 := by
  induction h with
  | release => simp [mass]; omega
  | supply => simp [mass]; omega
  | later _ ih => simp [mass] at *; omega

theorem closed_mass_zero {rs : List Int} (h : isClosed rs) : mass rs = 0 ∧ rs.sum = 0 := by
  induction rs with
  | nil => decide
  | cons r rs ih =>
    have hr := h r (by simp)
    have ht := ih (fun x hx => h x (by simp [hx]))
    simp [mass, hr, show (List.map Int.natAbs rs).sum = 0 from ht.1, ht.2]

theorem move_available_at_coordinate {c q r : Int} {rs : List Int} (hr : r ∈ rs)
    (possible : (q < c ∧ 0 < r) ∨ (0 < q ∧ r < 0)) :
    ∃ t, Move c (q, rs) t := by
  induction rs with
  | nil => simp at hr
  | cons x rs ih =>
    rcases List.mem_cons.mp hr with rfl | hm
    · rcases possible with ⟨hq, hp⟩ | ⟨hq, hn⟩
      · exact ⟨_, Move.release hq hp⟩
      · exact ⟨_, Move.supply hq hn⟩
    · obtain ⟨⟨q', rest⟩, step⟩ := ih hm
      exact ⟨(q', x :: rest), Move.later step⟩

theorem nonpositive_zero_sum {rs : List Int} (h : ∀ r ∈ rs, r ≤ 0) (hs : 0 ≤ rs.sum) :
    isClosed rs := by
  induction rs with
  | nil => intro r hr; simp at hr
  | cons r rs ih =>
    have hr := h r (by simp)
    have htail : ∀ x ∈ rs, x ≤ 0 := fun x hx => h x (by simp [hx])
    have hsum : rs.sum ≤ 0 := by
      clear ih hs hr h
      induction rs with
      | nil => decide
      | cons x xs ih =>
        have hx := htail x (by simp)
        have ht := ih (fun y hy => htail y (by simp [hy]))
        simp only [List.sum_cons]
        omega
    simp only [List.sum_cons] at hs
    have hzero : r = 0 := by omega
    have ht := ih htail (by omega)
    intro x hx
    rcases List.mem_cons.mp hx with rfl | hm
    · exact hzero
    · exact ht x hm

theorem nonnegative_zero_sum {rs : List Int} (h : ∀ r ∈ rs, 0 ≤ r) (hs : rs.sum ≤ 0) :
    isClosed rs := by
  induction rs with
  | nil => intro r hr; simp at hr
  | cons r rs ih =>
    have hr := h r (by simp)
    have htail : ∀ x ∈ rs, 0 ≤ x := fun x hx => h x (by simp [hx])
    have hsum : 0 ≤ rs.sum := by
      clear ih hs hr h
      induction rs with
      | nil => decide
      | cons x xs ih =>
        have hx := htail x (by simp)
        have ht := ih (fun y hy => htail y (by simp [hy]))
        simp only [List.sum_cons]
        omega
    simp only [List.sum_cons] at hs
    have hzero : r = 0 := by omega
    have ht := ih htail (by omega)
    intro x hx
    rcases List.mem_cons.mp hx with rfl | hm
    · exact hzero
    · exact ht x hm

theorem progress {c q : Int} {rs : List Int} (hc : 0 < c)
    (hq : boundedStock c q) (ht : boundedStock c (total (q, rs))) (openResiduals : ¬ isClosed rs) :
    ∃ t, Move c (q, rs) t := by
  by_contra stuck
  have less (hq' : q < c) : ∀ r ∈ rs, r ≤ 0 := by
    intro r hr
    by_contra h
    exact stuck (move_available_at_coordinate hr (Or.inl ⟨hq', by omega⟩))
  have more (hq' : 0 < q) : ∀ r ∈ rs, 0 ≤ r := by
    intro r hr
    by_contra h
    exact stuck (move_available_at_coordinate hr (Or.inr ⟨hq', by omega⟩))
  simp only [boundedStock, total, Prod.fst, Prod.snd] at hq ht
  apply openResiduals
  by_cases h0 : q = 0
  · exact nonpositive_zero_sum (less (by omega)) (by omega)
  by_cases htop : q = c
  · exact nonnegative_zero_sum (more (by omega)) (by omega)
  intro r hr
  have hl := less (by omega) r hr
  have hm := more (by omega) r hr
  omega

theorem path_conserves {c : Int} {s t : State} {n : Nat} (p : Path (Move c) s t n)
    (hs : boundedStock c s.1) : total s = total t ∧ boundedStock c t.1 := by
  induction p with
  | nil => exact ⟨rfl, hs⟩
  | cons step _ ih =>
    obtain ⟨he, hb⟩ := ih (move_preserves_bounds step hs)
    exact ⟨(move_preserves_total step).trans he, hb⟩

theorem closure_exists {c q : Int} {rs : List Int} (hc : 0 < c)
    (hq : boundedStock c q) (ht : boundedStock c (total (q, rs))) :
    ∃ t, isClosed t.2 ∧ Path (Move c) (q, rs) t (mass rs) := by
  by_cases h : isClosed rs
  · exact ⟨(q, rs), h, (closed_mass_zero h).1.symm ▸ Path.nil _⟩
  obtain ⟨⟨q', rs'⟩, step⟩ := progress hc hq ht h
  have hm := move_decreases_mass step
  have hq' := move_preserves_bounds step hq
  have ht' := (move_preserves_total step) ▸ ht
  obtain ⟨t, hclosed, p⟩ := closure_exists hc hq' ht'
  exact ⟨t, hclosed, hm.symm ▸ Path.cons step p⟩
termination_by mass rs
decreasing_by exact Nat.lt_of_succ_le (Nat.le_of_eq hm.symm)

theorem closure_iff_capacity {c q : Int} {rs : List Int} (hc : 0 < c)
    (hq : boundedStock c q) :
    (∃ (t : State) (n : Nat), isClosed t.2 ∧ Path (Move c) (q, rs) t n) ↔
      boundedStock c (total (q, rs)) := by
  constructor
  · rintro ⟨t, n, h, p⟩
    obtain ⟨he, hb⟩ := path_conserves p hq
    rw [he]
    simpa [total, (closed_mass_zero h).2] using hb
  · intro ht
    obtain ⟨t, h, p⟩ := closure_exists hc hq ht
    exact ⟨t, mass rs, h, p⟩

theorem no_move_from_zero_capacity {rs : List Int} {t : State} :
    ¬ Move 0 (0, rs) t := by
  have blocked {s u : State} (step : Move 0 s u) : s.1 ≠ 0 := by
    induction step with
    | release room _ => simp; omega
    | supply stock _ => simp; omega
    | later _ ih => exact ih
  intro h
  exact blocked h rfl

theorem zero_capacity_iff_already_closed {rs : List Int} :
    (∃ (t : State) (n : Nat), isClosed t.2 ∧ Path (Move 0) (0, rs) t n) ↔ isClosed rs := by
  constructor
  · rintro ⟨t, n, h, p⟩
    cases p with
    | nil => exact h
    | cons step _ => exact False.elim (no_move_from_zero_capacity step)
  · intro h
    exact ⟨(0, rs), 0, h, Path.nil _⟩
end Makkah.JointResidualClosure
