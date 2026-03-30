import * as Yup from 'yup'

const ipv4Regex = /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)\.?\b){4}$/
const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/
const domainRegex = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/
const urlRegex = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
const md5Regex = /^[a-fA-F0-9]{32}$/
const sha1Regex = /^[a-fA-F0-9]{40}$/
const sha256Regex = /^[a-fA-F0-9]{64}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const asnRegex = /^AS[0-9]+$/

function getIocValidationSchema(type: string): Yup.Schema {
  switch (type) {
    case 'ip':
      return Yup.string().test(
        'is-valid-ip',
        'Must be a valid IPv4 or IPv6 address',
        (value) => !value || ipv4Regex.test(value) || ipv6Regex.test(value)
      )
    case 'domain':
      return Yup.string().matches(domainRegex, 'Must be a valid domain name')
    case 'url':
      return Yup.string().url('Must be a valid URL').matches(urlRegex, 'Must be a valid HTTP/HTTPS URL')
    case 'md5':
      return Yup.string().length(32, 'Must be exactly 32 characters').matches(md5Regex, 'Must be a valid MD5 hash')
    case 'sha1':
      return Yup.string().length(40, 'Must be exactly 40 characters').matches(sha1Regex, 'Must be a valid SHA1 hash')
    case 'sha256':
      return Yup.string().length(64, 'Must be exactly 64 characters').matches(sha256Regex, 'Must be a valid SHA256 hash')
    case 'email':
      return Yup.string().email('Must be a valid email address').matches(emailRegex, 'Must be a valid email')
    case 'asn':
      return Yup.string().matches(asnRegex, 'Must be in format AS12345')
    default:
      return Yup.string()
  }
}

export const iocFormSchema = Yup.object().shape({
  type: Yup.string()
    .oneOf(['ip', 'domain', 'url', 'md5', 'sha1', 'sha256', 'email', 'asn'])
    .required('IOC type is required'),
  value: Yup.string().required('IOC value is required'),
  confidence: Yup.number().min(1, 'Min 1').max(100, 'Max 100').default(70),
  tags: Yup.string(),
  tlp: Yup.string().oneOf(['WHITE', 'GREEN', 'AMBER', 'RED']).default('GREEN'),
  source: Yup.string().oneOf(['Manual', 'Internal Report', 'Vendor', 'OSINT', 'Feed']).default('Manual'),
  notes: Yup.string().max(1000, 'Max 1000 characters'),
}).shape({
  value: Yup.string().when('type', (type, schema) => {
    if (type && type.length > 0) {
      return getIocValidationSchema(type[0])
    }
    return schema
  })
})

export type IocFormValues = Yup.InferType<typeof iocFormSchema>

export const iocTypeOptions = [
  { value: 'ip', label: 'IPv4 / IPv6 Address' },
  { value: 'domain', label: 'Domain' },
  { value: 'url', label: 'URL' },
  { value: 'md5', label: 'MD5 Hash' },
  { value: 'sha1', label: 'SHA1 Hash' },
  { value: 'sha256', label: 'SHA256 Hash' },
  { value: 'email', label: 'Email Address' },
  { value: 'asn', label: 'ASN (AS12345)' },
]

export const tlpOptions = [
  { value: 'WHITE', label: 'WHITE - No restriction' },
  { value: 'GREEN', label: 'GREEN - Limited distribution' },
  { value: 'AMBER', label: 'AMBER - Restricted distribution' },
  { value: 'RED', label: 'RED - Very restricted' },
]

export const sourceOptions = [
  { value: 'Manual', label: 'Manual Submission' },
  { value: 'Internal Report', label: 'Internal Report' },
  { value: 'Vendor', label: 'Vendor Report' },
  { value: 'OSINT', label: 'OSINT' },
  { value: 'Feed', label: 'Automated Feed' },
]
