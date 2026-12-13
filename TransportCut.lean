import Composition

/- Unit transfers are recorded as directed routes between endpoints. The
   step relationship determines where a unit can travel, independently of any
   policy used to select amongst available routes. -/
namespace Makkah.TransportCut
open Makkah.Composition
set_option autoImplicit false

theorem route_stays_in_closed_cut {V : Type} {edge : V → V → Prop} {inside : V → Prop}
    (closed : ∀ {u v}, edge u v → inside u → inside v)
    {u v : V} {n : Nat} (route : Path edge u v n) (source : inside u) : inside v := by
  induction route with
  | nil => exact source
  | cons h _ ih => exact ih (closed h source)

theorem cut_obstructs_transfer {V : Type} {edge : V → V → Prop} {inside : V → Prop}
    (closed : ∀ {u v}, edge u v → inside u → inside v) {u v : V}
    (source : inside u) (outside : ¬ inside v) : ¬ ∃ n, Path edge u v n := by
  rintro ⟨_,route⟩
  exact outside (route_stays_in_closed_cut (edge := edge) (inside := inside)
    (fun h hs => closed h hs) route source)

theorem reverse_route {V : Type} {edge reverseEdge : V → V → Prop}
    (swap : ∀ {u v}, edge u v → reverseEdge v u)
    {u v : V} {n : Nat} (route : Path edge u v n) : Path reverseEdge v u n := by
  induction route with
  | nil => exact Path.nil _
  | cons h _ ih => exact append ih (Path.cons (swap h) (Path.nil _))

def remaining (surplus deficit units : Nat) : Nat := (surplus-units) + (deficit-units)

theorem transfer_residual_formula (surplus deficit units : Nat)
    (hs : units ≤ surplus) (hd : units ≤ deficit) :
    remaining surplus deficit units = surplus + deficit - 2*units := by
  unfold remaining
  omega

theorem full_transport_iff_all_balanced (surplus deficit units : Nat)
    (hs : units ≤ surplus) (hd : units ≤ deficit) :
    remaining surplus deficit units = 0 ↔ surplus = units ∧ deficit = units := by
  unfold remaining
  omega

theorem more_routes_reduce_residual (surplus deficit m n : Nat)
    (hmn : m ≤ n) (hs : n ≤ surplus) (hd : n ≤ deficit) :
    remaining surplus deficit m = remaining surplus deficit n + 2*(n-m) := by
  unfold remaining
  omega

theorem no_cut_capacity_cannot_clear_balance (p : Nat) (positive : 0 < p) :
    ((p : Int) - p) = 0 ∧ remaining p p 0 ≠ 0 := by
  simp [remaining]
  omega
end Makkah.TransportCut
