import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getCalculatorBySlug } from '@/data/calculators'
import { categories } from '@/data/categories'
import CalculatorShell from '@/components/CalculatorShell'
import ScientificCalculator from '@/calculators/ScientificCalculator'
import MortgageCalculator from '@/calculators/MortgageCalculator'
import BMICalculator from '@/calculators/BMICalculator'
import LoanCalculator from '@/calculators/LoanCalculator'
import CompoundInterestCalculator from '@/calculators/CompoundInterestCalculator'
import PercentageCalculator from '@/calculators/PercentageCalculator'
import AgeCalculator from '@/calculators/AgeCalculator'
import CalorieCalculator from '@/calculators/CalorieCalculator'
import FractionCalculator from '@/calculators/FractionCalculator'
import RetirementCalculator from '@/calculators/RetirementCalculator'
import AutoLoanCalculator from '@/calculators/AutoLoanCalculator'
import TaxCalculator from '@/calculators/TaxCalculator'
import InvestmentCalculator from '@/calculators/InvestmentCalculator'
import InflationCalculator from '@/calculators/InflationCalculator'
import SalaryCalculator from '@/calculators/SalaryCalculator'
import RandomNumberGenerator from '@/calculators/RandomNumberGenerator'
import TimeCalculator from '@/calculators/TimeCalculator'
import DateCalculator from '@/calculators/DateCalculator'
import GPACalculator from '@/calculators/GPACalculator'
import TipCalculator from '@/calculators/TipCalculator'
import InterestCalculator from '@/calculators/InterestCalculator'
import PaymentCalculator from '@/calculators/PaymentCalculator'
import AmortizationCalculator from '@/calculators/AmortizationCalculator'
import SimpleInterestCalculator from '@/calculators/SimpleInterestCalculator'
import CDCalculator from '@/calculators/CDCalculator'
import SalesTaxCalculator from '@/calculators/SalesTaxCalculator'
import VATCalculator from '@/calculators/VATCalculator'
import InterestRateCalculator from '@/calculators/InterestRateCalculator'
import CreditCardCalculator from '@/calculators/CreditCardCalculator'
import CreditCardPayoffCalculator from '@/calculators/CreditCardPayoffCalculator'
import DebtPayoffCalculator from '@/calculators/DebtPayoffCalculator'
import DebtConsolidationCalculator from '@/calculators/DebtConsolidationCalculator'
import DebtRatioCalculator from '@/calculators/DebtRatioCalculator'
import RepaymentCalculator from '@/calculators/RepaymentCalculator'
import StudentLoanCalculator from '@/calculators/StudentLoanCalculator'
import CollegeCostCalculator from '@/calculators/CollegeCostCalculator'
import Retirement401kCalculator from '@/calculators/Retirement401kCalculator'
import PensionCalculator from '@/calculators/PensionCalculator'
import SocialSecurityCalculator from '@/calculators/SocialSecurityCalculator'
import AnnuityCalculator from '@/calculators/AnnuityCalculator'
import AnnuityPayoutCalculator from '@/calculators/AnnuityPayoutCalculator'
import RothIRACalculator from '@/calculators/RothIRACalculator'
import IRACalculator from '@/calculators/IRACalculator'
import RMDCalculator from '@/calculators/RMDCalculator'
import SavingsCalculator from '@/calculators/SavingsCalculator'
import BudgetCalculator from '@/calculators/BudgetCalculator'
import RentCalculator from '@/calculators/RentCalculator'
import HouseAffordabilityCalculator from '@/calculators/HouseAffordabilityCalculator'
import RentVsBuyCalculator from '@/calculators/RentVsBuyCalculator'
import MortgagePayoffCalculator from '@/calculators/MortgagePayoffCalculator'
import MortgageAmortizationCalculator from '@/calculators/MortgageAmortizationCalculator'
import MortgageCalculatorUK from '@/calculators/MortgageCalculatorUK'
import CanadianMortgageCalculator from '@/calculators/CanadianMortgageCalculator'
import FHALoanCalculator from '@/calculators/FHALoanCalculator'
import VAMortgageCalculator from '@/calculators/VAMortgageCalculator'
import HomeEquityLoanCalculator from '@/calculators/HomeEquityLoanCalculator'
import HELOCCalculator from '@/calculators/HELOCCalculator'
import DownPaymentCalculator from '@/calculators/DownPaymentCalculator'
import RefinanceCalculator from '@/calculators/RefinanceCalculator'
import RealEstateCalculator from '@/calculators/RealEstateCalculator'
import RentalPropertyCalculator from '@/calculators/RentalPropertyCalculator'
import APRCalculator from '@/calculators/APRCalculator'
import PresentValueCalculator from '@/calculators/PresentValueCalculator'
import FutureValueCalculator from '@/calculators/FutureValueCalculator'
import IRRCalculator from '@/calculators/IRRCalculator'
import ROICalculator from '@/calculators/ROICalculator'
import PaybackPeriodCalculator from '@/calculators/PaybackPeriodCalculator'
import CommissionCalculator from '@/calculators/CommissionCalculator'
import MarginCalculator from '@/calculators/MarginCalculator'
import DiscountCalculator from '@/calculators/DiscountCalculator'
import PercentOffCalculator from '@/calculators/PercentOffCalculator'
import DepreciationCalculator from '@/calculators/DepreciationCalculator'
import AverageReturnCalculator from '@/calculators/AverageReturnCalculator'
import BondCalculator from '@/calculators/BondCalculator'
import MutualFundCalculator from '@/calculators/MutualFundCalculator'
import CurrencyCalculator from '@/calculators/CurrencyCalculator'
import TakeHomePayCalculator from '@/calculators/TakeHomePayCalculator'
import PersonalLoanCalculator from '@/calculators/PersonalLoanCalculator'
import BusinessLoanCalculator from '@/calculators/BusinessLoanCalculator'
import BoatLoanCalculator from '@/calculators/BoatLoanCalculator'
import LeaseCalculator from '@/calculators/LeaseCalculator'
import AutoLeaseCalculator from '@/calculators/AutoLeaseCalculator'
import CashBackOrLowInterestCalculator from '@/calculators/CashBackOrLowInterestCalculator'
import MarriageTaxCalculator from '@/calculators/MarriageTaxCalculator'
import EstateTaxCalculator from '@/calculators/EstateTaxCalculator'
import TriangleCalculator from '@/calculators/TriangleCalculator'
import VolumeCalculator from '@/calculators/VolumeCalculator'
import StandardDeviationCalculator from '@/calculators/StandardDeviationCalculator'
import NumberSequenceCalculator from '@/calculators/NumberSequenceCalculator'
import PercentErrorCalculator from '@/calculators/PercentErrorCalculator'
import ExponentCalculator from '@/calculators/ExponentCalculator'
import BinaryCalculator from '@/calculators/BinaryCalculator'
import HexCalculator from '@/calculators/HexCalculator'
import HalfLifeCalculator from '@/calculators/HalfLifeCalculator'
import QuadraticFormulaCalculator from '@/calculators/QuadraticFormulaCalculator'
import SlopeCalculator from '@/calculators/SlopeCalculator'
import LogCalculator from '@/calculators/LogCalculator'
import AreaCalculator from '@/calculators/AreaCalculator'
import SampleSizeCalculator from '@/calculators/SampleSizeCalculator'
import ProbabilityCalculator from '@/calculators/ProbabilityCalculator'
import StatisticsCalculator from '@/calculators/StatisticsCalculator'
import MeanMedianModeRangeCalculator from '@/calculators/MeanMedianModeRangeCalculator'
import PermutationCombinationCalculator from '@/calculators/PermutationCombinationCalculator'
import ZScoreCalculator from '@/calculators/ZScoreCalculator'
import ConfidenceIntervalCalculator from '@/calculators/ConfidenceIntervalCalculator'
import RatioCalculator from '@/calculators/RatioCalculator'
import DistanceCalculator from '@/calculators/DistanceCalculator'
import CircleCalculator from '@/calculators/CircleCalculator'
import SurfaceAreaCalculator from '@/calculators/SurfaceAreaCalculator'
import PythagoreanTheoremCalculator from '@/calculators/PythagoreanTheoremCalculator'
import RightTriangleCalculator from '@/calculators/RightTriangleCalculator'
import RootCalculator from '@/calculators/RootCalculator'
import LCMCalculator from '@/calculators/LCMCalculator'
import GCFCalculator from '@/calculators/GCFCalculator'
import FactorCalculator from '@/calculators/FactorCalculator'
import RoundingCalculator from '@/calculators/RoundingCalculator'
import MatrixCalculator from '@/calculators/MatrixCalculator'
import ScientificNotationCalculator from '@/calculators/ScientificNotationCalculator'
import BigNumberCalculator from '@/calculators/BigNumberCalculator'
import PrimeFactorizationCalculator from '@/calculators/PrimeFactorizationCalculator'
import CommonFactorCalculator from '@/calculators/CommonFactorCalculator'
import BasicCalculator from '@/calculators/BasicCalculator'
import LongDivisionCalculator from '@/calculators/LongDivisionCalculator'
import AverageCalculator from '@/calculators/AverageCalculator'
import PValueCalculator from '@/calculators/PValueCalculator'
import HoursCalculator from '@/calculators/HoursCalculator'
import GradeCalculator from '@/calculators/GradeCalculator'
import HeightCalculator from '@/calculators/HeightCalculator'
import ConcreteCalculator from '@/calculators/ConcreteCalculator'
import IPSubnetCalculator from '@/calculators/IPSubnetCalculator'
import BraSizeCalculator from '@/calculators/BraSizeCalculator'
import PasswordGenerator from '@/calculators/PasswordGenerator'
import DiceRoller from '@/calculators/DiceRoller'
import ConversionCalculator from '@/calculators/ConversionCalculator'
import FuelCostCalculator from '@/calculators/FuelCostCalculator'
import VoltageDropCalculator from '@/calculators/VoltageDropCalculator'
import BTUCalculator from '@/calculators/BTUCalculator'
import SquareFootageCalculator from '@/calculators/SquareFootageCalculator'
import TimeCardCalculator from '@/calculators/TimeCardCalculator'
import TimeZoneCalculator from '@/calculators/TimeZoneCalculator'
import LoveCalculator from '@/calculators/LoveCalculator'
import GDPCalculator from '@/calculators/GDPCalculator'
import GasMileageCalculator from '@/calculators/GasMileageCalculator'
import HorsepowerCalculator from '@/calculators/HorsepowerCalculator'
import EngineHorsepowerCalculator from '@/calculators/EngineHorsepowerCalculator'
import StairCalculator from '@/calculators/StairCalculator'
import ResistorCalculator from '@/calculators/ResistorCalculator'
import OhmsLawCalculator from '@/calculators/OhmsLawCalculator'
import ElectricityCalculator from '@/calculators/ElectricityCalculator'
import ShoeSizeConversion from '@/calculators/ShoeSizeConversion'
import MileageCalculator from '@/calculators/MileageCalculator'
import DensityCalculator from '@/calculators/DensityCalculator'
import MassCalculator from '@/calculators/MassCalculator'
import WeightCalculator from '@/calculators/WeightCalculator'
import SpeedCalculator from '@/calculators/SpeedCalculator'
import MolarityCalculator from '@/calculators/MolarityCalculator'
import MolecularWeightCalculator from '@/calculators/MolecularWeightCalculator'
import RomanNumeralConverter from '@/calculators/RomanNumeralConverter'
import GolfHandicapCalculator from '@/calculators/GolfHandicapCalculator'
import TireSizeCalculator from '@/calculators/TireSizeCalculator'
import RoofingCalculator from '@/calculators/RoofingCalculator'
import TileCalculator from '@/calculators/TileCalculator'
import MulchCalculator from '@/calculators/MulchCalculator'
import GravelCalculator from '@/calculators/GravelCalculator'
import WindChillCalculator from '@/calculators/WindChillCalculator'
import HeatIndexCalculator from '@/calculators/HeatIndexCalculator'
import DewPointCalculator from '@/calculators/DewPointCalculator'
import BandwidthCalculator from '@/calculators/BandwidthCalculator'
import Base64EncodeDecode from '@/calculators/Base64EncodeDecode'
import URLEncodeDecode from '@/calculators/URLEncodeDecode'
import TimeDurationCalculator from '@/calculators/TimeDurationCalculator'
import DayCounter from '@/calculators/DayCounter'
import DayOfTheWeekCalculator from '@/calculators/DayOfTheWeekCalculator'

const componentMap: Record<string, React.ComponentType<{ calculator: NonNullable<ReturnType<typeof getCalculatorBySlug>> }>> = {
  ScientificCalculator,
  MortgageCalculator,
  BMICalculator,
  LoanCalculator,
  CompoundInterestCalculator,
  PercentageCalculator,
  AgeCalculator,
  CalorieCalculator,
  FractionCalculator,
  RetirementCalculator,
  AutoLoanCalculator,
  TaxCalculator,
  InvestmentCalculator,
  InflationCalculator,
  SalaryCalculator,
  RandomNumberGenerator,
  TimeCalculator,
  DateCalculator,
  GPACalculator,
  TipCalculator,
  InterestCalculator,
  PaymentCalculator,
  AmortizationCalculator,
  SimpleInterestCalculator,
  CDCalculator,
  SalesTaxCalculator,
  VATCalculator,
  InterestRateCalculator,
  CreditCardCalculator,
  CreditCardPayoffCalculator,
  DebtPayoffCalculator,
  DebtConsolidationCalculator,
  DebtRatioCalculator,
  RepaymentCalculator,
  StudentLoanCalculator,
  CollegeCostCalculator,
  Retirement401kCalculator,
  PensionCalculator,
  SocialSecurityCalculator,
  AnnuityCalculator,
  AnnuityPayoutCalculator,
  RothIRACalculator,
  IRACalculator,
  RMDCalculator,
  SavingsCalculator,
  BudgetCalculator,
  RentCalculator,
  HouseAffordabilityCalculator,
  RentVsBuyCalculator,
  MortgagePayoffCalculator,
  MortgageAmortizationCalculator,
  MortgageCalculatorUK,
  CanadianMortgageCalculator,
  FHALoanCalculator,
  VAMortgageCalculator,
  HomeEquityLoanCalculator,
  HELOCCalculator,
  DownPaymentCalculator,
  RefinanceCalculator,
  RealEstateCalculator,
  RentalPropertyCalculator,
  APRCalculator,
  PresentValueCalculator,
  FutureValueCalculator,
  IRRCalculator,
  ROICalculator,
  PaybackPeriodCalculator,
  CommissionCalculator,
  MarginCalculator,
  DiscountCalculator,
  PercentOffCalculator,
  DepreciationCalculator,
  AverageReturnCalculator,
  BondCalculator,
  MutualFundCalculator,
  CurrencyCalculator,
  TakeHomePayCalculator,
  PersonalLoanCalculator,
  BusinessLoanCalculator,
  BoatLoanCalculator,
  LeaseCalculator,
  AutoLeaseCalculator,
  CashBackOrLowInterestCalculator,
  MarriageTaxCalculator,
  EstateTaxCalculator,
  TriangleCalculator,
  VolumeCalculator,
  StandardDeviationCalculator,
  NumberSequenceCalculator,
  PercentErrorCalculator,
  ExponentCalculator,
  BinaryCalculator,
  HexCalculator,
  HalfLifeCalculator,
  QuadraticFormulaCalculator,
  SlopeCalculator,
  LogCalculator,
  AreaCalculator,
  SampleSizeCalculator,
  ProbabilityCalculator,
  StatisticsCalculator,
  MeanMedianModeRangeCalculator,
  PermutationCombinationCalculator,
  ZScoreCalculator,
  ConfidenceIntervalCalculator,
  RatioCalculator,
  DistanceCalculator,
  CircleCalculator,
  SurfaceAreaCalculator,
  PythagoreanTheoremCalculator,
  RightTriangleCalculator,
  RootCalculator,
  LCMCalculator,
  GCFCalculator,
  FactorCalculator,
  RoundingCalculator,
  MatrixCalculator,
  ScientificNotationCalculator,
  BigNumberCalculator,
  PrimeFactorizationCalculator,
  CommonFactorCalculator,
  BasicCalculator,
  LongDivisionCalculator,
  AverageCalculator,
  PValueCalculator,
  HoursCalculator,
  GradeCalculator,
  HeightCalculator,
  ConcreteCalculator,
  IPSubnetCalculator,
  BraSizeCalculator,
  PasswordGenerator,
  DiceRoller,
  ConversionCalculator,
  FuelCostCalculator,
  VoltageDropCalculator,
  BTUCalculator,
  SquareFootageCalculator,
  TimeCardCalculator,
  TimeZoneCalculator,
  LoveCalculator,
  GDPCalculator,
  GasMileageCalculator,
  HorsepowerCalculator,
  EngineHorsepowerCalculator,
  StairCalculator,
  ResistorCalculator,
  OhmsLawCalculator,
  ElectricityCalculator,
  ShoeSizeConversion,
  MileageCalculator,
  DensityCalculator,
  MassCalculator,
  WeightCalculator,
  SpeedCalculator,
  MolarityCalculator,
  MolecularWeightCalculator,
  RomanNumeralConverter,
  GolfHandicapCalculator,
  TireSizeCalculator,
  RoofingCalculator,
  TileCalculator,
  MulchCalculator,
  GravelCalculator,
  WindChillCalculator,
  HeatIndexCalculator,
  DewPointCalculator,
  BandwidthCalculator,
  Base64EncodeDecode,
  URLEncodeDecode,
  TimeDurationCalculator,
  DayCounter,
  DayOfTheWeekCalculator,
}

export default function CalculatorPage() {
  const { slug } = useParams<{ slug: string }>()
  const calculator = getCalculatorBySlug(slug || '')

  if (!calculator) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-light text-[#f0f0f0] mb-4">Calculator Not Found</h1>
        <p className="text-[#888888] mb-6">The calculator you are looking for does not exist.</p>
        <Link to="/" className="text-[#4f46e5] hover:underline">Back to Home</Link>
      </div>
    )
  }

  const category = categories.find((c) => c.slug === calculator.category)
  const CalculatorComponent = calculator.component
    ? componentMap[calculator.component]
    : null

  return (
    <div className="page-enter-active">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#888888] mb-8">
          <Link to="/" className="hover:text-[#f0f0f0] transition-colors">Home</Link>
          <span>/</span>
          {category && (
            <>
              <Link to={`/category/${category.slug}`} className="hover:text-[#f0f0f0] transition-colors capitalize">
                {category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-[#f0f0f0]">{calculator.name}</span>
        </div>

        <Link
          to={category ? `/category/${category.slug}` : '/'}
          className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-[#f0f0f0] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {category?.name || 'Home'}
        </Link>

        {/* Calculator Content */}
        {CalculatorComponent ? (
          <CalculatorComponent calculator={calculator} />
        ) : (
          <CalculatorShell calculator={calculator} />
        )}

        {/* Related Calculators */}
        {category && (
          <div className="mt-16">
            <h2 className="text-xl font-light text-[#f0f0f0] mb-6">More from {category.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Simple related links */}
              {Array.from({ length: 6 }).map((_, i) => {
                const relatedCalc = calculator;
                if (!relatedCalc) return null;
                return (
                  <Link
                    key={i}
                    to={`/calculator/${relatedCalc.slug}`}
                    className="block p-4 bg-[#111111] border border-[#1a1a1a] rounded-xl hover:border-[#444444] transition-colors"
                  >
                    <p className="text-sm font-medium text-[#f0f0f0]">{relatedCalc.name}</p>
                    <p className="text-xs text-[#888888] mt-1">{relatedCalc.description.slice(0, 60)}...</p>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
