import Lean
import Std

namespace Makkah.Smoke

theorem makkah_add (a w d : Int) (h : a % 2 = w % 2) :
    (a + d) % 2 = (w + d) % 2 := by omega

theorem makkah_sub (a w d : Int) (h : a % 2 = w % 2) :
    (a - d) % 2 = (w + d) % 2 := by omega

end Makkah.Smoke


namespace Makkah

def terminal (a : Int) (c : Nat) : Bool :=
  decide ((a = -1 ∧ c = 1) ∨ (a = 1 ∧ c = 1) ∨
    (a = -2 ∧ c = 2) ∨ (a = 0 ∧ c = 2) ∨ (a = 2 ∧ c = 2))

def bounded (a : Int) : Bool := decide (-20 ≤ a ∧ a ≤ 20)

-- Stream entries: (digit, startsLeftPhase). D/X must not cross phases.
def reach : Nat → List (Int × Bool) → Int → Nat → Bool
  | _, [], a, c => terminal a c
  | 0, _ :: _, _, _ => false
  | n+1, (v, _) :: xs, a, c =>
    (bounded (a-v) && reach n xs (a-v) c) ||
    (bounded (a+v) && reach n xs (a+v) c) ||
    (match xs with
      | [] => false
      | (w, leftStart) :: ys =>
        decide (a = 0 ∧ c = 1 ∧ v = 0) && !leftStart &&
          bounded (10-w) && reach n ys (10-w) 2)

def closes : List (Int × Bool) → Bool
  | [] => false
  | (v, _) :: xs => bounded (10-v) && reach xs.length xs (10-v) 1

-- 0190091, zero-based center 3 then center 4 (ROUND 11C case 2978).
theorem fixed_center_fails :
    closes [(0,false),(9,false),(1,false),(9,true),(1,false),(0,false)] = false := by decide

theorem relocated_center_closes :
    closes [(9,false),(1,false),(0,true),(9,false),(1,false),(0,false)] = true := by decide

-- 0090009, all four legal centers (ROUND 11C case 2889).
theorem fusion_center_1_fails :
    closes [(9,false),(0,false),(0,false),(0,false),(9,false),(0,true)] = false := by decide

theorem fusion_center_3_fails :
    closes [(0,false),(0,false),(9,false),(9,true),(0,false),(0,false)] = false := by decide

theorem fusion_center_4_fails :
    closes [(0,false),(9,false),(0,true),(9,false),(0,false),(0,false)] = false := by decide

theorem fusion_center_5_fails :
    closes [(9,false),(0,true),(0,false),(9,false),(0,false),(0,false)] = false := by decide

-- General fixed-state repetition. Does not certify the source segment interiors.
def repeatStep {S : Type} (f : S → S) : Nat → S → S
  | 0, s => s
  | n+1, s => f (repeatStep f n s)

theorem repeat_fixed {S : Type} (f : S → S) (s : S) (h : f s = s) (n : Nat) :
    repeatStep f n s = s := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [repeatStep, ih, h]

def rightLoop (s : Int × Nat) : Int × Nat := ((s.1+1)-1,s.2)
def leftLoop (s : Int × Nat) : Int × Nat := ((s.1-1)+1,s.2)

theorem right_loop_repeats (n : Nat) : repeatStep rightLoop n (9,2) = (9,2) :=
  repeat_fixed rightLoop (9,2) (by decide) n

theorem left_loop_repeats (n : Nat) : repeatStep leftLoop n (13,2) = (13,2) :=
  repeat_fixed leftLoop (13,2) (by decide) n


end Makkah

namespace Makkah.Formal

set_option autoImplicit false

def Digit := Int × Bool

def legalDigit (d : Int) : Prop := 0 ≤ d ∧ d ≤ 9

def bounded (a : Int) : Prop := -20 ≤ a ∧ a ≤ 20

def weight : List Digit → Int
  | [] => 0
  | (d, _) :: xs => d + weight xs

inductive Run : Int → Int → List Digit → Int → Int → Prop where
  | done (a c : Int) : Run a c [] a c
  | plus {a c d b e : Int} {flag : Bool} {xs : List Digit} :
      legalDigit d → bounded (a+d) → Run (a+d) c xs b e →
      Run a c ((d,flag)::xs) b e
  | minus {a c d b e : Int} {flag : Bool} {xs : List Digit} :
      legalDigit d → bounded (a-d) → Run (a-d) c xs b e →
      Run a c ((d,flag)::xs) b e
  | restart {d b e : Int} {flag : Bool} {xs : List Digit} :
      legalDigit d → bounded (10-d) → Run (10-d) 2 xs b e →
      Run 0 1 ((0,flag)::(d,false)::xs) b e

def terminal (a c : Int) : Prop :=
  (a = -1 ∧ c = 1) ∨ (a = 1 ∧ c = 1) ∨
  (a = -2 ∧ c = 2) ∨ (a = 0 ∧ c = 2) ∨ (a = 2 ∧ c = 2)

def ClosedWith (d : Int) (xs : List Digit) (c : Int) : Prop :=
  legalDigit d ∧ bounded (10-d) ∧
  ∃ b : Int, Run (10-d) 1 xs b c ∧ terminal b c

theorem run_parity {a c b e : Int} {xs : List Digit} (h : Run a c xs b e) :
    b % 2 = (a + weight xs) % 2 := by
  induction h <;> simp [weight] at * <;> omega

theorem terminal_parity {a c : Int} (h : terminal a c) : a % 2 = c % 2 := by
  unfold terminal at h
  omega

theorem closed_weight_parity {d c : Int} {xs : List Digit} (h : ClosedWith d xs c) :
    c % 2 = (d + weight xs) % 2 := by
  rcases h with ⟨_, _, b, hr, ht⟩
  have hp := run_parity hr
  have hq := terminal_parity ht
  omega

theorem closed_carry_cases {d c : Int} {xs : List Digit} (h : ClosedWith d xs c) :
    c = 1 ∨ c = 2 := by
  rcases h with ⟨_, _, b, _, ht⟩
  unfold terminal at ht
  omega

theorem even_requires_two {d c : Int} {xs : List Digit}
    (h : ClosedWith d xs c) (hw : (d + weight xs) % 2 = 0) : c = 2 := by
  have hp := closed_weight_parity h
  have hc := closed_carry_cases h
  omega

theorem odd_requires_one {d c : Int} {xs : List Digit}
    (h : ClosedWith d xs c) (hw : (d + weight xs) % 2 = 1) : c = 1 := by
  have hp := closed_weight_parity h
  have hc := closed_carry_cases h
  omega


end Makkah.Formal

namespace Makkah.Bridge

set_option autoImplicit false

-- Integer-scaled error bounds. This is a generic additive lemma only.
-- It does not establish an encoding of zeta or physical observables.
def total : List Int → Int
  | [] => 0
  | x::xs => x + total xs

inductive Errors : List Int → List Int → List Int → Prop where
  | nil : Errors [] [] []
  | cons {x y e : Int} {xs ys es : List Int} :
      0 ≤ e → -e ≤ x-y → x-y ≤ e → Errors xs ys es →
      Errors (x::xs) (y::ys) (e::es)

theorem sum_error {xs ys es : List Int} (h : Errors xs ys es) :
    -total es ≤ total xs - total ys ∧ total xs - total ys ≤ total es := by
  induction h <;> simp [total] at * <;> omega


end Makkah.Bridge

#print axioms Makkah.Smoke.makkah_add
#print axioms Makkah.Smoke.makkah_sub
#print axioms Makkah.fixed_center_fails
#print axioms Makkah.relocated_center_closes
#print axioms Makkah.fusion_center_1_fails
#print axioms Makkah.fusion_center_3_fails
#print axioms Makkah.fusion_center_4_fails
#print axioms Makkah.fusion_center_5_fails
#print axioms Makkah.repeat_fixed
#print axioms Makkah.right_loop_repeats
#print axioms Makkah.left_loop_repeats
#print axioms Makkah.Formal.run_parity
#print axioms Makkah.Formal.terminal_parity
#print axioms Makkah.Formal.closed_weight_parity
#print axioms Makkah.Formal.closed_carry_cases
#print axioms Makkah.Formal.even_requires_two
#print axioms Makkah.Formal.odd_requires_one
#print axioms Makkah.Bridge.sum_error

#eval "MAKKAH ROUND 14 BATCH END - inspect all errors and axioms"
