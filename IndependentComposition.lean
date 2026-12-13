import Composition

namespace Makkah.IndependentComposition
open Makkah.Composition
set_option autoImplicit false

-- A slot contains the complete local state, including consumed resources.
-- R is fixed throughout. Different list positions are independent instances.
inductive Step {S : Type} (R : S → S → Prop) : List S → List S → Prop where
  | slot (before after : List S) {s t : S} (h : R s t) :
      Step R (before ++ s :: after) (before ++ t :: after)

theorem step_context {S : Type} {R : S → S → Prop} {xs ys : List S}
    (h : Step R xs ys) (before after : List S) :
    Step R (before ++ xs ++ after) (before ++ ys ++ after) := by
  cases h with
  | slot left right h =>
    simpa only [List.append_assoc, List.cons_append] using
      (Step.slot (before ++ left) (right ++ after) h)

theorem lift_local_path {S : Type} {R : S → S → Prop} {s t : S} {n : Nat}
    (p : Path R s t n) (before after : List S) :
    Path (Step R) (before ++ s :: after) (before ++ t :: after) n := by
  induction p with
  | nil s => exact Path.nil _
  | cons h p ih => exact Path.cons (Step.slot before after h) ih

theorem path_context {S : Type} {R : S → S → Prop} {xs ys : List S} {n : Nat}
    (p : Path (Step R) xs ys n) (before after : List S) :
    Path (Step R) (before ++ xs ++ after) (before ++ ys ++ after) n := by
  induction p with
  | nil xs => exact Path.nil _
  | cons h p ih => exact Path.cons (step_context h before after) ih

theorem independent_append {S : Type} {R : S → S → Prop}
    {xs xs' ys ys' : List S} {m n : Nat}
    (p : Path (Step R) xs xs' m) (q : Path (Step R) ys ys' n) :
    Path (Step R) (xs ++ ys) (xs' ++ ys') (m+n) := by
  have hp : Path (Step R) (xs ++ ys) (xs' ++ ys) m := by
    simpa only [List.nil_append] using path_context p [] ys
  have hq : Path (Step R) (xs' ++ ys) (xs' ++ ys') n := by
    simpa only [List.append_nil] using path_context q xs' []
  exact append hp hq

theorem independent_reverse_order {S : Type} {R : S → S → Prop}
    {xs xs' ys ys' : List S} {m n : Nat}
    (p : Path (Step R) xs xs' m) (q : Path (Step R) ys ys' n) :
    Path (Step R) (xs ++ ys) (xs' ++ ys') (m+n) := by
  have hq : Path (Step R) (xs ++ ys) (xs ++ ys') n := by
    simpa only [List.append_nil] using path_context q xs []
  have hp : Path (Step R) (xs ++ ys') (xs' ++ ys') m := by
    simpa only [List.nil_append] using path_context p [] ys'
  simpa only [Nat.add_comm n m] using (append hq hp)

theorem step_preserves_slots {S : Type} {R : S → S → Prop} {xs ys : List S}
    (h : Step R xs ys) : xs.length=ys.length := by
  cases h
  simp

theorem path_preserves_slots {S : Type} {R : S → S → Prop} {xs ys : List S}
    {n : Nat} (p : Path (Step R) xs ys n) : xs.length=ys.length := by
  induction p with
  | nil xs => rfl
  | cons h p ih => exact (step_preserves_slots h).trans ih

def doubleCopies {S : Type} : Nat → List S → List S
  | 0, xs => xs
  | k+1, xs => doubleCopies k xs ++ doubleCopies k xs

theorem doubling_slots {S : Type} (xs : List S) (k : Nat) :
    (doubleCopies k xs).length=2^k*xs.length := by
  induction k with
  | zero => simp [doubleCopies]
  | succ k ih =>
    simp [doubleCopies, ih, Nat.pow_succ, Nat.mul_two, Nat.add_mul]

theorem nat_sum_append (xs ys : List Nat) : (xs ++ ys).sum=xs.sum+ys.sum := by
  induction xs with
  | nil => simp
  | cons x xs ih => simp [List.sum_cons, ih, Nat.add_assoc]

theorem doubling_additive_measure {S : Type} (measure : S → Nat)
    (xs : List S) (k : Nat) :
    ((doubleCopies k xs).map measure).sum=2^k*(xs.map measure).sum := by
  induction k with
  | zero => simp [doubleCopies]
  | succ k ih =>
    simp [doubleCopies, ih, nat_sum_append, Nat.pow_succ, Nat.mul_two, Nat.add_mul]

theorem doubling_paths {S : Type} {R : S → S → Prop}
    {xs ys : List S} {n : Nat} (p : Path (Step R) xs ys n) (k : Nat) :
    Path (Step R) (doubleCopies k xs) (doubleCopies k ys) (2^k*n) := by
  induction k with
  | zero => simpa [doubleCopies] using p
  | succ k ih =>
    simpa only [doubleCopies, Nat.pow_succ, Nat.mul_two, Nat.add_mul] using
      (independent_append ih ih)

theorem six_doublings_paths {S : Type} {R : S → S → Prop}
    {xs ys : List S} {n : Nat} (p : Path (Step R) xs ys n) :
    Path (Step R) (doubleCopies 6 xs) (doubleCopies 6 ys) (64*n) := by
  simpa using doubling_paths p 6

theorem six_doublings_slots {S : Type} (xs : List S) (h : xs.length=102) :
    (doubleCopies 6 xs).length=6528 := by
  rw [doubling_slots, h]

#print axioms step_context
#print axioms lift_local_path
#print axioms path_context
#print axioms independent_append
#print axioms independent_reverse_order
#print axioms step_preserves_slots
#print axioms path_preserves_slots
#print axioms doubling_slots
#print axioms nat_sum_append
#print axioms doubling_additive_measure
#print axioms doubling_paths
#print axioms six_doublings_paths
#print axioms six_doublings_slots
end Makkah.IndependentComposition
